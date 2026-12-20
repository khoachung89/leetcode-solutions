export function relocateMarbles(nums: number[], moveFrom: number[], moveTo: number[]): number[] {
  const occupied = new Set<number>(nums);
  for (let i = 0; i < moveFrom.length; i++) {
    occupied.delete(moveFrom[i]); // every marble at moveFrom[i] leaves together
    occupied.add(moveTo[i]);
  }
  return [...occupied].sort((a, b) => a - b);
}
