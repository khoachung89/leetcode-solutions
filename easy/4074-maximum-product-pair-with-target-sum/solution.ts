export function maxProductPair(nums: number[], target: number): number[] {
  const first = new Map<number, number>();
  nums.forEach((x, i) => {
    if (!first.has(x)) first.set(x, i);
  });
  let best: number | null = null;
  let ans = [-1, -1];
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    const y = target - x;
    if (x > y && first.has(y) && (best === null || x * y > best)) {
      best = x * y;
      ans = [i, first.get(y) as number];
    }
  }
  return ans;
}
