export function kidsWithCandies(candies: number[], extraCandies: number): boolean[] {
  const best = Math.max(...candies);
  return candies.map((c) => c + extraCandies >= best);
}
