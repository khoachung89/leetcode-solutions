/**
 * @param {number} n
 * @param {number[][]} restrictions
 * @param {number[][]} requests
 * @return {boolean[]}
 */
var friendRequests = function (n, restrictions, requests) {
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]]; // path halving
      x = parent[x];
    }
    return x;
  };

  const result = [];
  for (const [u, v] of requests) {
    const ru = find(u), rv = find(v);
    if (ru === rv) {
      result.push(true); // already in the same group
      continue;
    }
    let ok = true;
    // Merging ru and rv is forbidden if some restricted pair would end up together.
    for (const [x, y] of restrictions) {
      const rx = find(x), ry = find(y);
      if ((rx === ru && ry === rv) || (rx === rv && ry === ru)) {
        ok = false;
        break;
      }
    }
    if (ok) parent[ru] = rv;
    result.push(ok);
  }
  return result;
};

module.exports = { friendRequests };
