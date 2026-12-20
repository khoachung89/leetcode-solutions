/**
 * @param {number[][]} isInfected
 * @return {number}
 */
var containVirus = function (isInfected) {
  const g = isInfected;
  const m = g.length, n = g[0].length;
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  let walls = 0;
  while (true) {
    const seen = Array.from({ length: m }, () => new Array(n).fill(false));
    const regions = [];
    const threats = []; // threatened healthy cells, encoded as r * n + c
    const needs = [];
    for (let r = 0; r < m; r++) {
      for (let c = 0; c < n; c++) {
        if (g[r][c] !== 1 || seen[r][c]) continue;
        const cells = [];
        const threat = new Set();
        let need = 0;
        seen[r][c] = true;
        const stack = [[r, c]];
        while (stack.length) {
          const [x, y] = stack.pop();
          cells.push([x, y]);
          for (const [dx, dy] of dirs) {
            const a = x + dx, b = y + dy;
            if (a < 0 || a >= m || b < 0 || b >= n) continue;
            if (g[a][b] === 1 && !seen[a][b]) {
              seen[a][b] = true;
              stack.push([a, b]);
            } else if (g[a][b] === 0) {
              threat.add(a * n + b);
              need++; // one wall per infected-healthy edge
            }
          }
        }
        regions.push(cells);
        threats.push(threat);
        needs.push(need);
      }
    }
    if (regions.length === 0) break;
    let worst = 0;
    for (let i = 1; i < regions.length; i++) {
      if (threats[i].size > threats[worst].size) worst = i;
    }
    if (threats[worst].size === 0) break;
    walls += needs[worst];
    for (const [x, y] of regions[worst]) g[x][y] = 2; // quarantined for good
    threats.forEach((threat, i) => {
      if (i === worst) return;
      for (const code of threat) g[Math.floor(code / n)][code % n] = 1;
    });
  }
  return walls;
};

module.exports = { containVirus };
