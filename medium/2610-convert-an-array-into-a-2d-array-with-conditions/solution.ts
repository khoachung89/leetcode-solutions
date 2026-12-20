export function findMatrix(nums: number[]): number[][] {
  const count = new Map<number, number>(); // value -> how many copies were placed so far
  const rows: number[][] = [];
  for (const x of nums) {
    const k = count.get(x) ?? 0; // the k-th copy of x goes to row k
    if (k === rows.length) rows.push([]);
    rows[k].push(x);
    count.set(x, k + 1);
  }
  return rows;
}
