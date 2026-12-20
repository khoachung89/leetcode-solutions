/**
 * @param {number} n
 * @param {number[][]} roads
 * @return {number}
 */
var maximumImportance = function (n, roads) {
  const deg = new Array(n).fill(0);
  for (const [a, b] of roads) {
    deg[a]++;
    deg[b]++;
  }
  deg.sort((x, y) => x - y);
  // the k-th smallest degree gets value k (1-based)
  let total = 0;
  for (let k = 0; k < n; k++) total += deg[k] * (k + 1);
  return total;
};

module.exports = { maximumImportance };
