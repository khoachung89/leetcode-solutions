/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function (nums) {
  let mx = 0;
  for (const x of nums) mx = Math.max(mx, x);
  let bits = 0;
  while (1 << bits <= mx) bits++;
  const size = 1 << bits;
  const full = size - 1;
  // best[mask] = largest value of nums whose bits all lie inside mask (0 if none)
  const best = new Int32Array(size);
  for (const x of nums) if (x > best[x]) best[x] = x;
  for (let b = 1; b < size; b <<= 1) {
    for (let mask = 0; mask < size; mask++) {
      if (mask & b && best[mask ^ b] > best[mask]) best[mask] = best[mask ^ b];
    }
  }
  let ans = 0;
  for (const x of nums) ans = Math.max(ans, x * best[full ^ x]);
  return ans;
};

module.exports = { maxProduct };
