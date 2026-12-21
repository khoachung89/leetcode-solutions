/**
 * @param {number[]} nums
 * @return {number}
 */
var sortableIntegers = function (nums) {
  const n = nums.length;
  // nxt[i] = first index j >= i with nums[j] > nums[j + 1] (a descent), or n
  const nxt = new Array(n + 1).fill(n);
  for (let i = n - 2; i >= 0; i--) nxt[i] = nums[i] > nums[i + 1] ? i : nxt[i + 1];
  let total = 0;
  for (let k = 1; k <= n; k++) {
    if (n % k !== 0) continue;
    let ok = true;
    let prevMax = -Infinity;
    for (let s = 0; s < n; s += k) {
      const e = s + k - 1; // last index of the block
      const t = nxt[s];
      let lo, hi;
      if (t >= e) {
        // no descent inside: already sorted
        lo = nums[s];
        hi = nums[e];
      } else {
        // one descent allowed, and the block must wrap around
        if (nxt[t + 1] < e || nums[e] > nums[s]) { ok = false; break; }
        lo = nums[t + 1];
        hi = nums[t];
      }
      if (prevMax > lo) { ok = false; break; }
      prevMax = hi;
    }
    if (ok) total += k;
  }
  return total;
};

module.exports = { sortableIntegers };
