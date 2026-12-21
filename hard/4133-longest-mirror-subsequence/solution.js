/**
 * @param {number[]} nums
 * @return {number}
 */
var longestMirrorSubsequence = function (nums) {
  const n = nums.length;
  const half = Math.floor(n / 2);
  const off = 20 * half; // sums of up to `half` values lie in [-off, off]
  const size = 2 * off + 1;
  const layer = (half + 1) * size;

  // t[(i * (half + 1) + m) * size + s + off]: can we pick m of the first i values with sum s?
  const table = (values) => {
    const t = new Uint8Array((values.length + 1) * layer);
    t[off] = 1;
    for (let i = 0; i < values.length; i++) {
      const v = values[i];
      const cur = i * layer, nxt = (i + 1) * layer;
      t.copyWithin(nxt, cur, cur + layer);
      for (let m = 1; m <= half; m++) {
        const src = cur + (m - 1) * size, dst = nxt + m * size;
        for (let s = 0; s < size; s++) {
          if (t[src + s] && s + v >= 0 && s + v < size) t[dst + s + v] = 1;
        }
      }
    }
    return t;
  };

  const pre = table(nums);
  const rev = table(nums.slice().reverse()); // rev layer j: picks from the last j values

  const match = (i, j) => {
    for (let m = half; m > 0; m--) {
      const a = i * layer + m * size, b = j * layer + m * size;
      for (let s = 0; s < size; s++) if (pre[a + s] && rev[b + s]) return m;
    }
    return 0;
  };

  let best = 1;
  for (let b = 1; b < n; b++) best = Math.max(best, 2 * match(b, n - b)); // even length
  for (let c = 0; c < n; c++) best = Math.max(best, 2 * match(c, n - 1 - c) + 1); // odd length
  return best;
};

module.exports = { longestMirrorSubsequence };
