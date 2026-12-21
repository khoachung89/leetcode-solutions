export function minElement(nums: number[]): number {
  const digitSum = (x: number): number => {
    let s = 0;
    for (; x > 0; x = Math.floor(x / 10)) s += x % 10;
    return s;
  };
  let best = Infinity;
  for (const x of nums) best = Math.min(best, digitSum(x));
  return best;
}
