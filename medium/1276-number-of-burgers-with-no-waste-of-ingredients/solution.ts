export function numOfBurgers(tomatoSlices: number, cheeseSlices: number): number[] {
  // 4j + 2s = tomato and j + s = cheese  =>  j = (tomato - 2 * cheese) / 2
  const diff = tomatoSlices - 2 * cheeseSlices;
  if (diff < 0 || diff % 2 !== 0) return [];
  const jumbo = diff / 2;
  const small = cheeseSlices - jumbo;
  if (small < 0) return [];
  return [jumbo, small];
}
