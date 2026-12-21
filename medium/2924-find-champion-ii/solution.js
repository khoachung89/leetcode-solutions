/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
var findChampion = function (n, edges) {
  // A team is beaten by someone exactly when it has an incoming edge.
  const beaten = new Array(n).fill(false);
  for (const [, v] of edges) beaten[v] = true;
  let champion = -1;
  for (let i = 0; i < n; i++) {
    if (!beaten[i]) {
      // The champion is unique only if exactly one team is unbeaten.
      if (champion !== -1) return -1;
      champion = i;
    }
  }
  return champion;
};

module.exports = { findChampion };
