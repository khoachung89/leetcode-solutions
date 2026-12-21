/**
 * @param {number[]} parent
 * @param {number[]} op
 * @param {number[]} score
 * @return {number}
 */
var maxScore = function (parent, op, score) {
  const n = parent.length;
  const children = Array.from({ length: n }, () => []);
  for (let i = 1; i < n; i++) children[parent[i]].push(i);
  const order = [0];
  for (let h = 0; h < order.length; h++) for (const v of children[order[h]]) order.push(v);
  const best = new Array(n).fill(0);
  for (let h = n - 1; h >= 0; h--) {
    const u = order[h], ch = children[u];
    if (ch.length === 0) {
      best[u] = score[u];
      continue;
    }
    let total = 0, low = Infinity;
    for (const v of ch) {
      total += best[v];
      low = Math.min(low, best[v]);
    }
    if (op[u] === 1 || low < 0) total -= low;
    best[u] = score[u] + total;
  }
  return best[0];
};

module.exports = { maxScore };
