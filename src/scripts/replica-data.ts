/**
 * The WeighWay replica: its two measurement tables rebuilt in SQLite with the
 * same keys and checks as supabase/schema.sql in the WeighWay repo, filled
 * with made-up data. Shared by the static page (schema and queries as text)
 * and the in-browser engine (src/components/doc/Replica.astro).
 */

export const schema = `-- Same keys and checks as WeighWay's Postgres schema.
-- Postgres-only parts (Row Level Security, auth.users, triggers) are left out.
CREATE TABLE weight_entries (
  user_id    TEXT    NOT NULL,
  entry_date TEXT    NOT NULL,                       -- date
  weight_kg  NUMERIC NOT NULL CHECK (weight_kg >= 20 AND weight_kg <= 300),
  created_at TEXT    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, entry_date)                  -- one entry per person per day
);

CREATE TABLE height_entries (
  user_id        TEXT    NOT NULL,
  effective_date TEXT    NOT NULL,                   -- height is a history, not one value
  height_cm      INTEGER NOT NULL CHECK (height_cm >= 100 AND height_cm <= 250),
  updated_at     TEXT    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, effective_date)
);`;

export interface ReplicaQuery {
  id: string;
  title: string;
  /** What the query demonstrates, in one sentence. */
  note: string;
  sql: string;
}

export const queries: ReplicaQuery[] = [
  {
    id: 'bmi',
    title: 'BMI with the height valid on each day',
    note: 'Each entry uses the height measured at that time, so older BMI values stay correct after a new height is recorded.',
    sql: `WITH sized AS (
  SELECT w.entry_date, w.weight_kg,
         (SELECT h.height_cm FROM height_entries h
           WHERE h.user_id = w.user_id AND h.effective_date <= w.entry_date
           ORDER BY h.effective_date DESC LIMIT 1) AS height_cm
  FROM weight_entries w
  WHERE w.user_id = 'user-a'
    AND w.entry_date BETWEEN '2026-10-10' AND '2026-10-20'  -- height changed on 10-15
)
SELECT entry_date, weight_kg, height_cm,
       ROUND(weight_kg / ((height_cm / 100.0) * (height_cm / 100.0)), 1) AS bmi
FROM sized
ORDER BY entry_date;`,
  },
  {
    id: 'trend',
    title: '7-day trend over real calendar days',
    note: 'A RANGE window over the day number, so missed days shorten the window instead of stretching it.',
    sql: `SELECT entry_date, weight_kg,
       ROUND(AVG(weight_kg) OVER (
         ORDER BY julianday(entry_date)
         RANGE BETWEEN 6 PRECEDING AND CURRENT ROW), 2) AS avg_7d,
       COUNT(*) OVER (
         ORDER BY julianday(entry_date)
         RANGE BETWEEN 6 PRECEDING AND CURRENT ROW) AS entries_in_window
FROM weight_entries
WHERE user_id = 'user-a'
ORDER BY entry_date DESC
LIMIT 14;`,
  },
  {
    id: 'months',
    title: 'Month by month',
    note: 'Averages, range and how many days were logged, per month.',
    sql: `SELECT strftime('%Y-%m', entry_date) AS month,
       COUNT(*)                 AS days_logged,
       ROUND(AVG(weight_kg), 2) AS avg_kg,
       MIN(weight_kg)           AS min_kg,
       MAX(weight_kg)           AS max_kg
FROM weight_entries
WHERE user_id = 'user-a'
GROUP BY month
ORDER BY month;`,
  },
  {
    id: 'upsert',
    title: 'Saving twice on one day updates the entry',
    note: 'The same upsert the app sends: the primary key turns a second save into an update, never a duplicate.',
    sql: `INSERT INTO weight_entries (user_id, entry_date, weight_kg)
VALUES ('user-a', '2026-11-28', 79.9)
ON CONFLICT (user_id, entry_date) DO UPDATE
  SET weight_kg = excluded.weight_kg, updated_at = CURRENT_TIMESTAMP
RETURNING entry_date, weight_kg, created_at, updated_at;`,
  },
  {
    id: 'check',
    title: 'The database rejects an impossible weight',
    note: 'The CHECK constraint stops bad data even if the app’s own validation were bypassed.',
    sql: `INSERT INTO weight_entries (user_id, entry_date, weight_kg)
VALUES ('user-a', '2026-11-29', 400);`,
  },
];

/** Small, seeded PRNG (mulberry32), so every visitor gets the same made-up data. */
function random(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const day = (start: string, offset: number) => {
  const date = new Date(`${start}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + offset);
  return date.toISOString().slice(0, 10);
};

/**
 * INSERT statements for 120 days of made-up entries for two people, with
 * skipped days and one height change, ending on 2026-11-28.
 */
export function seedSql(): string {
  const next = random(20261128);
  const start = '2026-08-01';
  const people = [
    { id: 'user-a', from: 84.6, slope: -0.04, heights: [['2026-08-01', 182], ['2026-10-15', 181]] },
    { id: 'user-b', from: 63.2, slope: 0.01, heights: [['2026-08-01', 168]] },
  ] as const;

  const rows: string[] = [];
  for (const person of people) {
    for (const [date, cm] of person.heights) rows.push(`INSERT INTO height_entries (user_id, effective_date, height_cm) VALUES ('${person.id}', '${date}', ${cm});`);
    for (let i = 0; i < 120; i++) {
      if (next() < 0.15) continue; // a missed day
      const kg = person.from + person.slope * i + (next() - 0.5) * 0.9;
      const date = day(start, i);
      const savedAt = `${date} 07:${String(Math.floor(next() * 60)).padStart(2, '0')}:00`;
      rows.push(
        `INSERT INTO weight_entries (user_id, entry_date, weight_kg, created_at, updated_at) VALUES ('${person.id}', '${date}', ${kg.toFixed(2)}, '${savedAt}', '${savedAt}');`,
      );
    }
  }
  return rows.join('\n');
}
