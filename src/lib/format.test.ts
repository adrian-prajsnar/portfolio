import { describe, expect, it } from 'vitest';
import { checkPeriod, formatLanguages, formatLocation, formatPeriod, formatQualification, formatSheetNumber } from './format';

describe('formatPeriod', () => {
  it('formats a finished period of months', () => {
    expect(formatPeriod({ start: '2025-01', end: '2025-10' })).toBe('01/2025 — 10/2025');
  });

  it('formats a finished period of years', () => {
    expect(formatPeriod({ start: '2021', end: '2024' })).toBe('2021 — 2024');
  });

  it('ends an ongoing period with "now"', () => {
    expect(formatPeriod({ start: '2025-11' })).toBe('11/2025 — now');
  });
});

describe('checkPeriod', () => {
  it('accepts YYYY and YYYY-MM dates', () => {
    const period = { start: '2021', end: '2025-12' } as const;
    expect(checkPeriod(period)).toBe(period);
  });

  it.each(['2025/11', '2025-13', '2025-00', '25-1', '2025-1'])('rejects "%s"', (date) => {
    // Cast: the point is to catch what the type system lets through or never sees.
    expect(() => checkPeriod({ start: date as '2025' })).toThrow(`Invalid date "${date}"`);
  });

  it('checks the end date too', () => {
    expect(() => checkPeriod({ start: '2021', end: '2024-13' as '2024' })).toThrow('Invalid date "2024-13"');
  });
});

describe('formatLanguages', () => {
  it('lists languages, with the fluency in brackets where given', () => {
    expect(formatLanguages([{ language: 'Polish' }, { language: 'English', fluency: 'B2' }])).toBe('Polish, English (B2)');
  });

  it('returns an empty string for no languages', () => {
    expect(formatLanguages([])).toBe('');
  });
});

describe('formatLocation', () => {
  it('joins city and country', () => {
    expect(formatLocation({ city: 'Kraków', country: 'Poland' })).toBe('Kraków, Poland');
  });
});

describe('formatQualification', () => {
  it('adds the area after the study type', () => {
    expect(formatQualification({ studyType: 'Bachelor’s degree', area: 'Social Economy' })).toBe('Bachelor’s degree, Social Economy');
  });

  it('shows the study type alone when there is no area', () => {
    expect(formatQualification({ studyType: 'IT Technician' })).toBe('IT Technician');
  });
});

describe('formatSheetNumber', () => {
  it('pads to two digits', () => {
    expect(formatSheetNumber(1)).toBe('01');
    expect(formatSheetNumber(12)).toBe('12');
  });

  it('does not truncate larger numbers', () => {
    expect(formatSheetNumber(100)).toBe('100');
  });
});
