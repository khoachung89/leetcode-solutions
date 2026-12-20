export function minImpossibleOR(nums: number[]): number {
  const present = new Set<number>(nums);
  let p = 1;
  while (present.has(p)) p *= 2;
  return p;
}
