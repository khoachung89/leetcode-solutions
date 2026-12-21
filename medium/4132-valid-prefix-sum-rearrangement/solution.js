/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
function rearrangeArray(nums, k) {
  const a = [...nums].sort((x, y) => x - y);
  const n = a.length;
  let prefix = 0; // at most 1e14, exact in a double
  for (let i = 0; i < n; i++) {
    prefix += a[i];
    if (prefix !== k) continue;
    // The sorted order hits k exactly at index i.
    if (i === n - 1) return []; // the whole sum is k: every order ends there
    if (a[n - 1] !== a[i]) {
      // Put a larger value at i: this prefix jumps past k and stays above it.
      [a[i], a[n - 1]] = [a[n - 1], a[i]];
      return a;
    }
    if (a[0] === a[i]) return []; // all values equal and k is a multiple reached on the way
    // a[i..] all equal v > a[0]: moving the smallest value to the end skips over k.
    return a.slice(1).concat(a[0]);
  }
  return a;
}

module.exports = { rearrangeArray };
