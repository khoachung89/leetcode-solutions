/**
 * @param {string[]} strs
 * @return {number}
 */
var numSimilarGroups = function (strs) {
  const n = strs.length;
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]]; // path halving
      x = parent[x];
    }
    return x;
  };
  // All words are anagrams, so equal or exactly two differing positions
  // means one swap turns a into b.
  const similar = (a, b) => {
    let diff = 0;
    for (let i = 0; i < a.length; i++) {
      if (a[i] !== b[i] && ++diff > 2) return false;
    }
    return diff === 0 || diff === 2;
  };
  let groups = n;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const ri = find(i);
      const rj = find(j);
      if (ri !== rj && similar(strs[i], strs[j])) {
        parent[ri] = rj;
        groups--;
      }
    }
  }
  return groups;
};

module.exports = { numSimilarGroups };
