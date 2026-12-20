export function findPoisonedDuration(timeSeries: number[], duration: number): number {
  if (timeSeries.length === 0) return 0;
  let total = 0;
  for (let i = 0; i + 1 < timeSeries.length; i++) {
    // an attack counts fully unless the next one cuts it short
    total += Math.min(duration, timeSeries[i + 1] - timeSeries[i]);
  }
  return total + duration;
}
