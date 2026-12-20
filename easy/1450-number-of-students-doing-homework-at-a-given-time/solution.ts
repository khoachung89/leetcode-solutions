export function busyStudent(startTime: number[], endTime: number[], queryTime: number): number {
  let count = 0;
  // A student is busy when the query time falls inside their closed interval.
  for (let i = 0; i < startTime.length; i++) {
    if (startTime[i] <= queryTime && queryTime <= endTime[i]) count++;
  }
  return count;
}
