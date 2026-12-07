import { describe, expect, it } from 'vitest';
import { slugify } from './slug';

describe('slugify', () => {
  it('lowercases and joins words with hyphens', () => {
    expect(slugify('Leasing Risk-Check Connector')).toBe('leasing-risk-check-connector');
  });

  it('strips accents', () => {
    expect(slugify('Kraków')).toBe('krakow');
  });

  it('collapses runs of punctuation and trims hyphens from the ends', () => {
    expect(slugify('  Row Level Security on weight_entries, from supabase/schema.sql!  ')).toBe(
      'row-level-security-on-weight-entries-from-supabase-schema-sql',
    );
  });

  it('keeps the vCard file name stable', () => {
    expect(slugify('Adrian Prajsnar')).toBe('adrian-prajsnar');
  });
});
