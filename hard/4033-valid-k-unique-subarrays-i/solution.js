// murmur3 finalizer on 32 bits: a fixed pseudo-random label for each value
function mix(x, seed) {
  let z = (Math.imul(x, 0x9e3779b1) + seed) >>> 0;
  z = Math.imul(z ^ (z >>> 16), 0x85ebca6b) >>> 0;
  z = Math.imul(z ^ (z >>> 13), 0xc2b2ae35) >>> 0;
  return (z ^ (z >>> 16)) >>> 0;
}

/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number[][]} queries
 * @return {boolean[]}
 */
var validSubarrays = function (nums, k, queries) {
  const n = nums.length;
  // prefix XOR of 64-bit labels (two 32-bit halves): only even counts <=> equal prefixes
  const hi = new Uint32Array(n + 1);
  const lo = new Uint32Array(n + 1);
  for (let i = 0; i < n; i++) {
    hi[i + 1] = (hi[i] ^ mix(nums[i], 0x1234567)) >>> 0;
    lo[i + 1] = (lo[i] ^ mix(nums[i], 0x7654321)) >>> 0;
  }

  // offline distinct count: sweep right ends, a 1 only at each value's last occurrence
  const tree = new Int32Array(n + 1);
  const add = (i, v) => {
    for (i++; i <= n; i += i & -i) tree[i] += v;
  };
  const prefix = (i) => {
    let s = 0;
    for (; i > 0; i -= i & -i) s += tree[i];
    return s;
  };

  const order = queries.map((_, i) => i).sort((a, b) => queries[a][1] - queries[b][1]);
  const last = new Map();
  const ans = new Array(queries.length).fill(false);
  let r = -1;
  for (const q of order) {
    const [l, h] = queries[q];
    while (r < h) {
      r++;
      const x = nums[r];
      if (last.has(x)) add(last.get(x), -1);
      last.set(x, r);
      add(r, 1);
    }
    if (hi[l] === hi[h + 1] && lo[l] === lo[h + 1]) {
      ans[q] = prefix(h + 1) - prefix(l) === k;
    }
  }
  return ans;
};

module.exports = { validSubarrays };
