export function numberOfSubarrays(nums: number[]): number {
  const vals: number[] = []; // strictly decreasing values
  const cnts: number[] = []; // how many visible copies of each value
  let total = 0;
  for (const x of nums) {
    while (vals.length && vals[vals.length - 1] < x) {
      vals.pop();
      cnts.pop();
    }
    if (vals.length && vals[vals.length - 1] === x) cnts[cnts.length - 1]++;
    else {
      vals.push(x);
      cnts.push(1);
    }
    total += cnts[cnts.length - 1];
  }
  return total;
}
