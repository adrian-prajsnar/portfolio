/**
 * Display strings for the structured facts in src/config/site.ts. The data
 * stays machine-readable (for JSON-LD, resume.json and the vCard); pages,
 * the CV and the link-preview cards format it here, so they all read alike.
 */
import type { EducationItem, Language, PartialDate, Period } from '../config/site';

/**
 * Throws unless every date in `period` is YYYY or YYYY-MM, so a typo in
 * site.ts fails the build instead of publishing a wrong date. The type alone
 * cannot catch it: nothing type-checks the build.
 */
export function checkPeriod(period: Period): Period {
  for (const date of [period.start, period.end]) {
    if (date !== undefined && !/^\d{4}(-(0[1-9]|1[0-2]))?$/.test(date)) {
      throw new Error(`Invalid date "${date}" in src/config/site.ts (expected YYYY or YYYY-MM)`);
    }
  }
  return period;
}

/** "2025-11" → "11/2025"; "2021" → "2021". */
function formatPartialDate(date: PartialDate): string {
  const [year, month] = date.split('-');
  return month ? `${month}/${year}` : year;
}

/** { start: "2025-11" } → "11/2025 — now"; { start: "2021", end: "2024" } → "2021 — 2024". */
export function formatPeriod(period: Period): string {
  const { start, end } = checkPeriod(period);
  return `${formatPartialDate(start)} — ${end ? formatPartialDate(end) : 'now'}`;
}

/** → "Kraków, Poland". */
export function formatLocation({ city, country }: { city: string; country: string }): string {
  return `${city}, ${country}`;
}

/** → "Polish, English (B2)". */
export function formatLanguages(languages: readonly Language[]): string {
  return languages.map(({ language, fluency }) => (fluency ? `${language} (${fluency})` : language)).join(', ');
}

/** → "Bachelor’s degree, Social Economy", or just the study type when there is no separate area. */
export function formatQualification({ studyType, area }: Pick<EducationItem, 'studyType' | 'area'>): string {
  return area ? `${studyType}, ${area}` : studyType;
}

/** Two-digit sheet, notice and list numbers, as on a drawing: 1 → "01". */
export function formatSheetNumber(n: number): string {
  return String(n).padStart(2, '0');
}
