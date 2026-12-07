/**
 * URL- and id-safe form of a title: "Leasing Risk-Check Connector" →
 * "leasing-risk-check-connector", "Kraków" → "krakow". Used for element ids
 * and generated file names, so it must stay stable for a given input.
 */
export function slugify(text: string): string {
  return text
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
