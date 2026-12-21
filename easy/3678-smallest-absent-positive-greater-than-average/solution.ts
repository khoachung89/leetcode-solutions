export function smallestAbsent(nums: number[]): number {
  const present = new Set(nums);
  let sum = 0;
  for (const v of nums) sum += v;
  // smallest integer strictly above sum / n
  let x = Math.max(1, Math.floor(sum / nums.length) + 1);
  while (present.has(x)) x++;
  return x;
}
