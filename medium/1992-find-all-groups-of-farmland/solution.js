/**
 * @param {number[][]} land
 * @return {number[][]}
 */
var findFarmland = function (land) {
  const m = land.length, n = land[0].length;
  const groups = [];
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      // a group starts at a farmland cell with no farmland above or to its left
      if (land[i][j] === 1 && (i === 0 || land[i - 1][j] === 0) && (j === 0 || land[i][j - 1] === 0)) {
        let r = i;
        while (r + 1 < m && land[r + 1][j] === 1) r++;
        let c = j;
        while (c + 1 < n && land[i][c + 1] === 1) c++;
        groups.push([i, j, r, c]);
      }
    }
  }
  return groups;
};

module.exports = { findFarmland };
