/**
 * @param {number} c
 * @param {number[][]} connections
 * @param {number[][]} queries
 * @return {number[]}
 */
var processQueries = function (c, connections, queries) {
  const parent = Array.from({ length: c + 1 }, (_, i) => i);
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  for (const [a, b] of connections) {
    const ra = find(a), rb = find(b);
    if (ra !== rb) parent[ra] = rb;
  }

  // members of each grid in increasing id order, with a pointer that only moves
  // forward (a station never comes back online)
  const members = new Map();
  for (let x = 1; x <= c; x++) {
    const r = find(x);
    if (!members.has(r)) members.set(r, []);
    members.get(r).push(x);
  }
  const ptr = new Array(c + 1).fill(0);
  const offline = new Array(c + 1).fill(false);

  const ans = [];
  for (const [kind, x] of queries) {
    if (kind === 2) {
      offline[x] = true;
      continue;
    }
    if (!offline[x]) {
      ans.push(x);
      continue;
    }
    const r = find(x);
    const lst = members.get(r);
    let p = ptr[r];
    while (p < lst.length && offline[lst[p]]) p++;
    ptr[r] = p;
    ans.push(p < lst.length ? lst[p] : -1);
  }
  return ans;
};

module.exports = { processQueries };
