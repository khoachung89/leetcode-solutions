export function filterRestaurants(
  restaurants: number[][],
  veganFriendly: number,
  maxPrice: number,
  maxDistance: number,
): number[] {
  return restaurants
    .filter((r) => (veganFriendly === 0 || r[2] === 1) && r[3] <= maxPrice && r[4] <= maxDistance)
    .sort((x, y) => y[1] - x[1] || y[0] - x[0])
    .map((r) => r[0]);
}
