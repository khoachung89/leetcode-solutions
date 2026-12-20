/**
 * @param {number[]} queries
 * @param {number} m
 * @return {number[]}
 */
var processQueries = function (queries, m) {
  const n = queries.length;
  const size = n + m;
  const tree = new Array(size + 1).fill(0);
  const add = (i, delta) => {
    for (; i <= size; i += i & -i) tree[i] += delta;
  };
  const prefix = (i) => {
    let s = 0;
    for (; i > 0; i -= i & -i) s += tree[i];
    return s;
  };
  const pos = new Array(m + 1).fill(0);
  for (let v = 1; v <= m; v++) {
    pos[v] = n + v;
    add(pos[v], 1);
  }
  const result = [];
  let front = n;
  for (const q of queries) {
    result.push(prefix(pos[q]) - 1);
    add(pos[q], -1);
    pos[q] = front;
    add(front, 1);
    front--;
  }
  return result;
};

module.exports = { processQueries };
