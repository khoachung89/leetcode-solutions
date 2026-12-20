export function countOdds(low: number, high: number): number {
  // odd numbers in [0, x] number floor((x + 1) / 2); subtract those in [0, low - 1]
  return Math.floor((high + 1) / 2) - Math.floor(low / 2);
}
