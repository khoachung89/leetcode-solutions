/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var popcountDepth = function (nums, queries) {
  // values reach 10^15, beyond 32 bits, so count bits arithmetically
  const ones = (x) => { let c = 0; while (x > 0) { c += x % 2; x = Math.floor(x / 2); } return c; };
  const depth = (x) => { let d = 0; while (x !== 1) { x = ones(x); d++; } return d; };

  const n = nums.length;
  const D = 6; // depths 0..5 are possible for x <= 10^15
  const trees = Array.from({ length: D }, () => new Int32Array(n + 1));
  const add = (t, i, delta) => { for (i++; i <= n; i += i & -i) t[i] += delta; };
  const prefix = (t, i) => { let s = 0; for (; i > 0; i -= i & -i) s += t[i]; return s; };

  const cur = nums.map(depth);
  cur.forEach((d, i) => add(trees[d], i, 1));

  const out = [];
  for (const q of queries) {
    if (q[0] === 1) {
      const [, l, r, kk] = q;
      if (kk >= D) out.push(0);
      else out.push(prefix(trees[kk], r + 1) - prefix(trees[kk], l));
    } else {
      const [, idx, val] = q;
      const d = depth(val);
      if (d !== cur[idx]) {
        add(trees[cur[idx]], idx, -1);
        add(trees[d], idx, 1);
        cur[idx] = d;
      }
    }
  }
  return out;
};

module.exports = { popcountDepth };
