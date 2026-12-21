export function countSpecialIntegers(nums: number[]): number {
  const first = new Map<number, number>();
  const last = new Map<number, number>();
  const count = new Map<number, number>();
  nums.forEach((x, i) => {
    if (!first.has(x)) first.set(x, i);
    last.set(x, i);
    count.set(x, (count.get(x) ?? 0) + 1);
  });
  // one block <=> the span from first to last occurrence holds only x
  let res = 0;
  for (const [x, c] of count) if (last.get(x)! - first.get(x)! + 1 === c) res++;
  return res;
}
