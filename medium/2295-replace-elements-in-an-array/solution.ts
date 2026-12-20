export function arrayChange(nums: number[], operations: number[][]): number[] {
  const a = nums.slice();
  const where = new Map<number, number>(); // value -> index (values stay distinct)
  a.forEach((x, i) => where.set(x, i));
  for (const [oldVal, newVal] of operations) {
    const i = where.get(oldVal)!;
    where.delete(oldVal);
    a[i] = newVal;
    where.set(newVal, i);
  }
  return a;
}
