export function distributeCandies(candyType: number[]): number {
  // She may eat n / 2 candies, and can never get more kinds than exist.
  return Math.min(new Set(candyType).size, candyType.length >> 1);
}
