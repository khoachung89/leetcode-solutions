export function countSmaller(nums: number[]): number[] {
  // Compress values to ranks 1..m so a Fenwick tree can count them.
  const sorted = [...new Set(nums)].sort((a, b) => a - b);
  const rank = new Map<number, number>();
  sorted.forEach((v, i) => rank.set(v, i + 1));
  const m = sorted.length;
  const tree = new Array<number>(m + 1).fill(0); // tree counts the values already seen (to the right)

  const add = (i: number): void => {
    for (; i <= m; i += i & -i) tree[i]++;
  };
  const countUpto = (i: number): number => {
    let total = 0;
    for (; i > 0; i -= i & -i) total += tree[i];
    return total;
  };

  const result = new Array<number>(nums.length).fill(0);
  for (let i = nums.length - 1; i >= 0; i--) {
    // walk from the right
    const r = rank.get(nums[i])!;
    result[i] = countUpto(r - 1); // strictly smaller values seen so far
    add(r);
  }
  return result;
}
