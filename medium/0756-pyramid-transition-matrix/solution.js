/**
 * @param {string} bottom
 * @param {string[]} allowed
 * @return {boolean}
 */
var pyramidTransition = function (bottom, allowed) {
  const tops = new Map(); // "AB" -> blocks that may sit on A and B
  for (const p of allowed) {
    const key = p.slice(0, 2);
    if (!tops.has(key)) tops.set(key, []);
    tops.get(key).push(p[2]);
  }
  const failed = new Set(); // rows already known to be dead ends

  const solve = (row) => {
    if (row.length === 1) return true;
    if (failed.has(row)) return false;
    const next = [];
    // Build every possible next row, one block at a time.
    const build = (i) => {
      if (i === row.length - 1) return solve(next.join(""));
      for (const c of tops.get(row.slice(i, i + 2)) || []) {
        next.push(c);
        if (build(i + 1)) return true;
        next.pop();
      }
      return false;
    };
    if (build(0)) return true;
    failed.add(row);
    return false;
  };

  return solve(bottom);
};

module.exports = { pyramidTransition };
