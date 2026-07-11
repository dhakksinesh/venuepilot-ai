import { describe, it, expect } from 'vitest';
import { formatDateString, formatTime, checkIfToday, calculateLeaveByTime } from '../../app/utils/dateUtils';
import { subHours, addHours } from 'date-fns';

describe('dateUtils', () => {
  it('formatDateString returns formatted date', () => {
    const d = new Date('2024-01-01T12:00:00Z');
    expect(formatDateString(d.toISOString())).toBeTruthy();
  });

  it('checkIfToday returns true for current date', () => {
    expect(checkIfToday(new Date().toISOString())).toBe(true);
    expect(checkIfToday(subHours(new Date(), 48).toISOString())).toBe(false);
  });

  it('calculateLeaveByTime subtracts travel duration and buffer', () => {
    const eventTime = new Date('2024-01-01T12:00:00Z');
    const travelSeconds = 1800; // 30 mins
    const bufferSeconds = 900; // 15 mins
    const leaveBy = calculateLeaveByTime(eventTime, travelSeconds, bufferSeconds);
    
    // Total subtracted = 45 mins
    expect(leaveBy.getTime()).toBe(eventTime.getTime() - 45 * 60000);
  });
});
