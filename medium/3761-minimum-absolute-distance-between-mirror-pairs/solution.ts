export function minMirrorPairDistance(nums: number[]): number {
  const last = new Map<number, number>(); // reverse(nums[i]) -> latest index i
  let best = -1;
  for (let j = 0; j < nums.length; j++) {
    const x = nums[j];
    const at = last.get(x);
    if (at !== undefined) {
      const d = j - at;
      if (best === -1 || d < best) best = d;
    }
    last.set(Number(String(x).split("").reverse().join("")), j);
  }
  return best;
}
