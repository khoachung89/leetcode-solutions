export function minimumDifference(nums: number[], k: number): number {
  let best = Infinity;
  let ors: number[] = []; // distinct ORs of subarrays ending at the current index, increasing
  for (const x of nums) {
    const nxt = [x];
    for (const v of ors) {
      const w = v | x;
      if (w !== nxt[nxt.length - 1]) nxt.push(w);
    }
    ors = nxt;
    for (const v of ors) best = Math.min(best, Math.abs(k - v));
  }
  return best;
}
