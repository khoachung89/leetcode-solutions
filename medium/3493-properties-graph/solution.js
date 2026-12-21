/**
 * @param {number[][]} properties
 * @param {number} k
 * @return {number}
 */
var numberOfComponents = function (properties, k) {
  const n = properties.length;
  const sets = properties.map((p) => new Set(p));
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  let components = n;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      // an edge exists when the two rows share at least k distinct values
      let common = 0;
      for (const v of sets[i]) if (sets[j].has(v)) common++;
      if (common >= k) {
        const a = find(i), b = find(j);
        if (a !== b) {
          parent[a] = b;
          components--;
        }
      }
    }
  }
  return components;
};

module.exports = { numberOfComponents };
