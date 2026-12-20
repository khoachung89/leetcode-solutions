/**
 * @param {number} n
 * @param {number[][]} meetings
 * @param {number} firstPerson
 * @return {number[]}
 */
var findAllPeople = function (n, meetings, firstPerson) {
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x) => {
    let root = x;
    while (parent[root] !== root) root = parent[root];
    while (parent[x] !== root) {
      const next = parent[x];
      parent[x] = root; // path compression
      x = next;
    }
    return root;
  };
  const union = (a, b) => {
    let ra = find(a);
    let rb = find(b);
    if (ra === rb) return;
    // Keep person 0's root as the root, so "knows the secret" is find(x) === find(0).
    if (rb === find(0)) [ra, rb] = [rb, ra];
    parent[rb] = ra;
  };

  union(0, firstPerson);
  const sorted = [...meetings].sort((p, q) => p[2] - q[2]);
  let i = 0;
  while (i < sorted.length) {
    let j = i;
    while (j < sorted.length && sorted[j][2] === sorted[i][2]) j++;
    for (let k = i; k < j; k++) union(sorted[k][0], sorted[k][1]);
    // People who met at this time but did not reach the secret forget these links.
    const root0 = find(0);
    for (let k = i; k < j; k++) {
      const [x, y] = sorted[k];
      if (find(x) !== root0) parent[x] = x;
      if (find(y) !== root0) parent[y] = y;
    }
    i = j;
  }
  const root0 = find(0);
  const result = [];
  for (let p = 0; p < n; p++) if (find(p) === root0) result.push(p);
  return result;
};

module.exports = { findAllPeople };
