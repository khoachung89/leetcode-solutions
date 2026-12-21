export function maximumScore(nums: number[], k: number): number {
  // Some optimal partition has a cut right before or right after the global
  // minimum, so try both linear rotations.
  let p = 0;
  for (let i = 1; i < nums.length; i++) if (nums[i] < nums[p]) p = i;
  const a = nums.slice(p).concat(nums.slice(0, p));
  const b = nums.slice(p + 1).concat(nums.slice(0, p + 1));
  return Math.max(linear(a, k), linear(b, k));
}

// at most k index-disjoint pairs i < j maximising sum |arr[j] - arr[i]|
function linear(arr: number[], k: number): number {
  const NEG = -Infinity;
  let free = new Array<number>(k + 1).fill(NEG);
  free[0] = 0;
  const up = new Array<number>(k + 1).fill(NEG);
  const down = new Array<number>(k + 1).fill(NEG);
  for (const x of arr) {
    const nf = free.slice();
    for (let t = 0; t < k; t++) {
      if (up[t] + x > nf[t + 1]) nf[t + 1] = up[t] + x;
      if (down[t] - x > nf[t + 1]) nf[t + 1] = down[t] - x;
    }
    for (let t = 0; t < k; t++) {
      const f = free[t];
      if (f === NEG) continue;
      if (f - x > up[t]) up[t] = f - x;
      if (f + x > down[t]) down[t] = f + x;
    }
    free = nf;
  }
  let best = 0;
  for (const v of free) if (v > best) best = v;
  return best;
}
