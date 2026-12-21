/**
 * @param {string} s
 * @param {number[][]} queries
 * @return {number[]}
 */
var minDeletions = function (s, queries) {
  const chars = s.split("");
  const n = chars.length;
  const tree = new Array(n + 1).fill(0); // Fenwick tree over bad[i] = (chars[i] == chars[i+1])
  const update = (i, delta) => {
    for (i++; i <= n; i += i & -i) tree[i] += delta;
  };
  const prefix = (i) => {
    let t = 0;
    for (; i > 0; i -= i & -i) t += tree[i];
    return t;
  };
  const bad = (i) => (i >= 0 && i < n - 1 && chars[i] === chars[i + 1] ? 1 : 0);
  for (let i = 0; i < n - 1; i++) if (bad(i)) update(i, 1);
  const out = [];
  for (const q of queries) {
    if (q[0] === 1) {
      const j = q[1];
      const b0 = bad(j - 1);
      const b1 = bad(j);
      chars[j] = chars[j] === "A" ? "B" : "A";
      const a0 = bad(j - 1);
      const a1 = bad(j);
      if (a0 !== b0) update(j - 1, a0 - b0);
      if (a1 !== b1) update(j, a1 - b1);
    } else {
      out.push(prefix(q[2]) - prefix(q[1])); // equal pairs (i, i+1) with l <= i < r
    }
  }
  return out;
};

module.exports = { minDeletions };
