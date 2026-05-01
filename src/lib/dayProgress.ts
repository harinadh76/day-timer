const TOTAL_MINUTES_IN_DAY = 1440;
const RING_LABEL_RADIUS = 180;
const RING_CENTER = 160;

export function getMinutesElapsed(date: Date) {
  return date.getHours() * 60 + date.getMinutes();
}

export function buildProgressSnapshot(date: Date) {
  const minutesElapsed = getMinutesElapsed(date);
  const minutesRemaining = TOTAL_MINUTES_IN_DAY - minutesElapsed;
  const completedPercent = (minutesElapsed / TOTAL_MINUTES_IN_DAY) * 100;

  return {
    minutesElapsed,
    minutesRemaining,
    completedPercent,
    dayLabel: date.toLocaleDateString(undefined, {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    }),
  };
}

export function formatClockTime(minutesElapsed: number) {
  const hours24 = Math.floor(minutesElapsed / 60);
  const minutes = minutesElapsed % 60;
  const suffix = hours24 >= 12 ? 'PM' : 'AM';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;

  return `${hours12}:${minutes.toString().padStart(2, '0')} ${suffix}`;
}

export function formatRemainingTime(minutesRemaining: number) {
  const hours = Math.floor(minutesRemaining / 60);
  const minutes = minutesRemaining % 60;
  return `${hours}h ${minutes}m`;
}

export function formatRemainingPhrase(minutesRemaining: number) {
  const hours = Math.floor(minutesRemaining / 60);
  const minutes = minutesRemaining % 60;
  return `${hours} hours ${minutes} minutes left`;
}

export const hourMarkers = Array.from({ length: 24 }, (_, hour) => {
  const angle = (hour / 24) * 2 * Math.PI - Math.PI / 2;
  const x = RING_CENTER + Math.cos(angle) * RING_LABEL_RADIUS;
  const y = RING_CENTER + Math.sin(angle) * RING_LABEL_RADIUS;

  return {
    hour,
    label: `${hour}`,
    x,
    y,
  };
});
