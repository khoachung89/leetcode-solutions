/**
 * @param {number[][]} isConnected
 * @return {number}
 */
var findCircleNum = function (isConnected) {
  const n = isConnected.length;
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]]; // path halving
      x = parent[x];
    }
    return x;
  };
  let provinces = n;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      // the matrix is symmetric: upper half is enough
      if (isConnected[i][j]) {
        const a = find(i);
        const b = find(j);
        if (a !== b) {
          parent[a] = b;
          provinces--; // every successful union merges two groups
        }
      }
    }
  }
  return provinces;
};

module.exports = { findCircleNum };
