export function maximumBags(capacity: number[], rocks: number[], additionalRocks: number): number {
  const need = capacity.map((c, i) => c - rocks[i]).sort((a, b) => a - b);
  let full = 0;
  for (const x of need) { // cheapest bags first
    if (x > additionalRocks) break;
    additionalRocks -= x;
    full++;
  }
  return full;
}
