import { format, isToday, addSeconds, isPast, differenceInSeconds } from 'date-fns';

export function formatDateString(isoString) {
  if (!isoString) return '';
  return format(new Date(isoString), 'PPpp');
}

export function formatTime(isoString) {
  if (!isoString) return '';
  return format(new Date(isoString), 'p');
}

export function checkIfToday(isoString) {
  if (!isoString) return false;
  return isToday(new Date(isoString));
}

export function calculateLeaveByTime(eventDateTime, travelDurationSeconds, bufferSeconds = 900) {
  if (!eventDateTime || typeof travelDurationSeconds !== 'number') return null;
  const totalSecondsBefore = travelDurationSeconds + bufferSeconds;
  return addSeconds(new Date(eventDateTime), -totalSecondsBefore);
}

export function isTimePast(dateObject) {
  if (!dateObject) return false;
  return isPast(dateObject);
}

export function isTimeSoon(dateObject, thresholdMinutes = 30) {
  if (!dateObject) return false;
  if (isPast(dateObject)) return false;
  const diff = differenceInSeconds(dateObject, new Date());
  return diff <= thresholdMinutes * 60;
}
