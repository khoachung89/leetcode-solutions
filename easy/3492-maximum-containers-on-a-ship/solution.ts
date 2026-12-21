export function maxContainers(n: number, w: number, maxWeight: number): number {
  // limited both by the number of cells and by the weight capacity
  return Math.min(n * n, Math.floor(maxWeight / w));
}
