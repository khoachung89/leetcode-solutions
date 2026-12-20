export function maxNumber(nums1: number[], nums2: number[], k: number): number[] {
  // Largest subsequence of length t, keeping order (monotonic stack).
  const pick = (nums: number[], t: number): number[] => {
    let drop = nums.length - t;
    const stack: number[] = [];
    for (const x of nums) {
      while (drop > 0 && stack.length && stack[stack.length - 1] < x) {
        stack.pop();
        drop--;
      }
      stack.push(x);
    }
    return stack.slice(0, t);
  };

  // Compare suffixes a[i..] and b[j..] lexicographically; true if a's is larger.
  const greater = (a: number[], i: number, b: number[], j: number): boolean => {
    while (i < a.length && j < b.length && a[i] === b[j]) {
      i++;
      j++;
    }
    if (j === b.length) return i < a.length;
    if (i === a.length) return false;
    return a[i] > b[j];
  };

  const merge = (a: number[], b: number[]): number[] => {
    const out: number[] = [];
    let i = 0;
    let j = 0;
    while (i < a.length || j < b.length) {
      if (greater(a, i, b, j)) out.push(a[i++]);
      else out.push(b[j++]);
    }
    return out;
  };

  let best: number[] = [];
  for (let i = Math.max(0, k - nums2.length); i <= Math.min(k, nums1.length); i++) {
    const cand = merge(pick(nums1, i), pick(nums2, k - i));
    if (best.length === 0 || greater(cand, 0, best, 0)) best = cand;
  }
  return best;
}
