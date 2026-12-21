export function minimumMoves(nums: number[], k: number, maxChanges: number): number {
  // ones next to Alice are the cheapest: a run of up to 3 consecutive ones
  // costs 0 (under her), 1, 1 (neighbours)
  let near = 0, run = 0;
  for (const v of nums) {
    run = v ? run + 1 : 0;
    near = Math.max(near, Math.min(run, 3));
  }
  near = Math.min(near, k);
  if (near + maxChanges >= k) {
    // every other one comes from a change: create next to Alice, swap in (2 moves)
    return Math.max(near - 1, 0) + 2 * (k - near);
  }

  // use every change (2 moves each); fetch the rest from real ones, cost = distance
  const need = k - maxChanges;
  const pos: number[] = [];
  nums.forEach((v, i) => { if (v) pos.push(i); });
  const pre: number[] = [0];
  for (const p of pos) pre.push(pre[pre.length - 1] + p);
  let best = Infinity;
  for (let left = 0; left + need <= pos.length; left++) {
    const right = left + need - 1;
    const mid = (left + right) >> 1; // Alice stands at the median one
    const cost = pos[mid] * (mid - left) - (pre[mid] - pre[left])
      + (pre[right + 1] - pre[mid + 1]) - pos[mid] * (right - mid);
    best = Math.min(best, cost);
  }
  return best + 2 * maxChanges;
}
