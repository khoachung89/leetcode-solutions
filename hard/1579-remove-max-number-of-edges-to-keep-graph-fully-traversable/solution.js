/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
var maxNumEdgesToRemove = function (n, edges) {
  const make = () => ({ parent: Array.from({ length: n + 1 }, (_, i) => i), comps: n });
  const find = (d, x) => {
    while (d.parent[x] !== x) {
      d.parent[x] = d.parent[d.parent[x]];
      x = d.parent[x];
    }
    return x;
  };
  const union = (d, a, b) => {
    const ra = find(d, a), rb = find(d, b);
    if (ra === rb) return false;
    d.parent[ra] = rb;
    d.comps--;
    return true;
  };

  const alice = make(), bob = make();
  let used = 0;
  // Shared edges first: one of them can replace two private edges.
  for (const [t, u, v] of edges) {
    if (t === 3) {
      const a = union(alice, u, v);
      const b = union(bob, u, v);
      if (a || b) used++;
    }
  }
  for (const [t, u, v] of edges) {
    if (t === 1 && union(alice, u, v)) used++;
    else if (t === 2 && union(bob, u, v)) used++;
  }
  if (alice.comps !== 1 || bob.comps !== 1) return -1;
  return edges.length - used;
};

module.exports = { maxNumEdgesToRemove };
