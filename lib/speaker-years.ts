/**
 * The conference years each speaker took part in. The page title and the short
 * line under the name on the profile page are both built from this list.
 *
 * Everyone with a profile page took part in 2026, so only people with other
 * years are listed. When someone returns in 2027, write for example
 * 'gary-illyes': [2025, 2026, 2027].
 */
const YEARS: Record<string, number[]> = {
  'andy-wu': [2025, 2026],
  'cristina-song': [2025, 2026],
  'gary-illyes': [2025, 2026],
  'jabez-reuben': [2025, 2026],
  'jamie-i-f': [2025, 2026],
  'jp-john-zhang': [2019, 2025, 2026],
  'marc-moeller': [2025, 2026],
  'marcus-pentzek': [2025, 2026],
  'nik-ranger': [2025, 2026],
  'roger-yin': [2025, 2026],
  'sacha-fournier': [2025, 2026],
  'tom-qiao': [2025, 2026],
  'tom-so': [2025, 2026],
  'zack-franklin': [2025, 2026],
};

export const speakerYears = (slug: string): number[] => YEARS[slug] ?? [2026];

/** "2026", "2025 & 2026" or "2025, 2026 & 2027". */
export function yearsText(slug: string): string {
  const years = speakerYears(slug);
  const last = years[years.length - 1];
  return years.length > 1 ? `${years.slice(0, -1).join(', ')} & ${last}` : `${last}`;
}
