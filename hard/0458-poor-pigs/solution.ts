export function poorPigs(buckets: number, minutesToDie: number, minutesToTest: number): number {
  // A pig can show T + 1 outcomes: it dies after round 1, 2, ..., T, or it survives.
  const states = Math.floor(minutesToTest / minutesToDie) + 1;
  let pigs = 0;
  let capacity = 1; // states ** pigs buckets can be told apart
  while (capacity < buckets) {
    capacity *= states;
    pigs++;
  }
  return pigs;
}
