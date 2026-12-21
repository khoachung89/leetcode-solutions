export function lastVisitedIntegers(nums: number[]): number[] {
  const seen: number[] = []; // positive integers in the order they appear
  const ans: number[] = [];
  let k = 0; // length of the current run of -1 values
  for (const x of nums) {
    if (x === -1) {
      k++;
      ans.push(k <= seen.length ? seen[seen.length - k] : -1);
    } else {
      seen.push(x);
      k = 0;
    }
  }
  return ans;
}
