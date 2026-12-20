export function maximumUnits(boxTypes: number[][], truckSize: number): number {
  // Take the boxes that carry the most units first.
  const sorted = [...boxTypes].sort((a, b) => b[1] - a[1]);
  let total = 0;
  for (const [count, units] of sorted) {
    const take = Math.min(count, truckSize);
    total += take * units;
    truckSize -= take;
    if (truckSize === 0) break;
  }
  return total;
}
