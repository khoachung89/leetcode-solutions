/**
 * @param {number} n
 * @param {number[][]} buildings
 * @return {number}
 */
var countCoveredBuildings = function (n, buildings) {
  const inf = n + 1;
  const rowMin = new Array(n + 1).fill(inf); // per x: smallest and largest y
  const rowMax = new Array(n + 1).fill(0);
  const colMin = new Array(n + 1).fill(inf); // per y: smallest and largest x
  const colMax = new Array(n + 1).fill(0);
  for (const [x, y] of buildings) {
    rowMin[x] = Math.min(rowMin[x], y);
    rowMax[x] = Math.max(rowMax[x], y);
    colMin[y] = Math.min(colMin[y], x);
    colMax[y] = Math.max(colMax[y], x);
  }
  let count = 0;
  for (const [x, y] of buildings) {
    if (rowMin[x] < y && y < rowMax[x] && colMin[y] < x && x < colMax[y]) count++;
  }
  return count;
};

module.exports = { countCoveredBuildings };
