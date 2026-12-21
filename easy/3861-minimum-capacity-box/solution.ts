export function minimumIndex(capacity: number[], itemSize: number): number {
  let best = -1;
  for (let i = 0; i < capacity.length; i++) {
    // Strict < keeps the smallest index among equal capacities.
    if (capacity[i] >= itemSize && (best === -1 || capacity[i] < capacity[best])) best = i;
  }
  return best;
}
