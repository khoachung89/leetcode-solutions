export function intersection(nums: number[][]): number[] {
  const count = new Array<number>(1001).fill(0); // values are in 1..1000
  for (const arr of nums) for (const x of arr) count[x]++;
  const result: number[] = [];
  for (let v = 0; v <= 1000; v++) if (count[v] === nums.length) result.push(v);
  return result;
}
