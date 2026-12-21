/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minSetBits = function (nums, k) {
  const n = nums.length;
  const pre = nums.slice(), suf = nums.slice();
  for (let i = 1; i < n; i++) if (i % k) pre[i] &= pre[i - 1];
  for (let i = n - 2; i >= 0; i--) if ((i + 1) % k) suf[i] &= suf[i + 1];
  let mx = 0;
  const xs = [];
  for (let i = 0; i + k <= n; i++) {
    const x = suf[i] & pre[i + k - 1];
    if (x === 0) return -1;
    xs.push(x);
    if (x > mx) mx = x;
  }
  let bits = 0;
  while ((1 << bits) <= mx) bits++;
  const size = 1 << bits, full = size - 1;
  const has = new Uint8Array(size);
  for (const x of xs) has[x] = 1;
  for (let b = 0; b < bits; b++) {
    const step = 1 << b;
    for (let i = 0; i < size; i++) if ((i & step) && has[i ^ step]) has[i] = 1;
  }
  const pc = new Uint8Array(size);
  for (let i = 1; i < size; i++) pc[i] = pc[i >> 1] + (i & 1);
  let best = bits;
  for (let y = 1; y <= full; y++) if (pc[y] < best && !has[full ^ y]) best = pc[y];
  return best;
};

module.exports = { minSetBits };
