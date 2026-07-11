import { describe, it, expect } from 'vitest';
import { isValidCoordinates, parseAddress } from '../../app/utils/locationUtils';

describe('locationUtils', () => {
  it('isValidCoordinates validates numbers correctly', () => {
    expect(isValidCoordinates(37.7749, -122.4194)).toBe(true);
    expect(isValidCoordinates(0, 0)).toBe(true);
    expect(isValidCoordinates('37.7', -122)).toBe(false);
    expect(isValidCoordinates(NaN, 122)).toBe(false);
  });

  it('parseAddress trims and handles null', () => {
    expect(parseAddress('  123 Main St  ')).toBe('123 Main St');
    expect(parseAddress(null)).toBe('');
    expect(parseAddress(undefined)).toBe('');
  });
});
