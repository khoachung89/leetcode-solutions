export function haveConflict(event1: string[], event2: string[]): boolean {
  // "HH:MM" strings compare in time order. Two closed intervals meet
  // unless one ends before the other starts.
  return !(event1[1] < event2[0] || event2[1] < event1[0]);
}
