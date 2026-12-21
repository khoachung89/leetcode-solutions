export function rearrangeArray(nums: number[]): number[] {
  const count = new Map<number, number>();
  for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
  const values = [...count.keys()].sort((a, b) => a - b);
  const rounds = Math.max(...count.values());
  const ans: number[] = [];
  for (let r = 0; r < rounds; r++) {
    for (const v of values) if ((count.get(v) as number) > r) ans.push(v);
  }
  return ans;
}
