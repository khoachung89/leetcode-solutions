/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
var numberOfEdgesAdded = function (n, edges) {
  const parent = Array.from({ length: n }, (_, i) => i);
  const parity = new Array(n).fill(0); // parity of the path weight from a node to its parent
  const size = new Array(n).fill(1);

  // returns the root; afterwards parity[x] is x's parity relative to the root
  const find = (x) => {
    const path = [];
    while (parent[x] !== x) {
      path.push(x);
      x = parent[x];
    }
    let acc = 0;
    for (let i = path.length - 1; i >= 0; i--) {
      const node = path[i]; // nodes closest to the root first
      acc ^= parity[node];
      parity[node] = acc;
      parent[node] = x;
    }
    return x;
  };

  let added = 0;
  for (const [u, v, w] of edges) {
    let ru = find(u), rv = find(v);
    let pu = parity[u], pv = parity[v]; // a root's parity is 0
    if (ru === rv) {
      if ((pu ^ pv) === w) added++; // the new cycle has even weight
      continue;
    }
    if (size[ru] < size[rv]) {
      [ru, rv] = [rv, ru];
      [pu, pv] = [pv, pu];
    }
    parent[rv] = ru;
    parity[rv] = pu ^ pv ^ w;
    size[ru] += size[rv];
    added++;
  }
  return added;
};

module.exports = { numberOfEdgesAdded };
