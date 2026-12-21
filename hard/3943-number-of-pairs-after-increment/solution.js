/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number[][]} queries
 * @return {number[]}
 */
var numberOfPairs = function (nums1, nums2, queries) {
  const n = nums2.length;
  const size = Math.max(1, Math.floor(Math.sqrt(n))); // block size ~ sqrt(n)
  const blocks = Math.ceil(n / size);
  const arr = nums2.slice(); // stored values; the true value is arr[i] + lazy[block]
  const lazy = new Array(blocks).fill(0);
  const cnt = [];
  for (let b = 0; b < blocks; b++) cnt.push(new Map());
  for (let i = 0; i < n; i++) {
    const c = cnt[Math.floor(i / size)];
    c.set(arr[i], (c.get(arr[i]) || 0) + 1);
  }
  const m1 = new Map(); // at most 5 distinct values of nums1 with their multiplicity
  for (const a of nums1) m1.set(a, (m1.get(a) || 0) + 1);
  const need = [...m1.entries()];
  const addOne = (i, val) => {
    const c = cnt[Math.floor(i / size)];
    const old = arr[i];
    const k = c.get(old) - 1;
    if (k === 0) c.delete(old);
    else c.set(old, k);
    arr[i] = old + val;
    c.set(arr[i], (c.get(arr[i]) || 0) + 1);
  };
  const ans = [];
  for (const q of queries) {
    if (q[0] === 1) {
      const [, x, y, val] = q;
      const bx = Math.floor(x / size), by = Math.floor(y / size);
      if (bx === by) {
        for (let i = x; i <= y; i++) addOne(i, val);
        continue;
      }
      for (let i = x; i < (bx + 1) * size; i++) addOne(i, val); // partial left block
      for (let b = bx + 1; b < by; b++) lazy[b] += val; // whole blocks: just the lazy tag
      for (let i = by * size; i <= y; i++) addOne(i, val); // partial right block
    } else {
      const tot = q[1];
      let total = 0;
      for (let b = 0; b < blocks; b++) {
        const c = cnt[b], base = tot - lazy[b];
        for (const [a, w] of need) total += w * (c.get(base - a) || 0); // nums2[k] must be tot - a
      }
      ans.push(total);
    }
  }
  return ans;
};

module.exports = { numberOfPairs };
