/**
 * @param {number[][]} isWater
 * @return {number[][]}
 */
var highestPeak = function (isWater) {
  const m = isWater.length, n = isWater[0].length;
  const height = Array.from({ length: m }, () => new Array(n).fill(-1));
  const qr = [], qc = [];
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (isWater[r][c] === 1) { height[r][c] = 0; qr.push(r); qc.push(c); }
    }
  }
  const dr = [1, -1, 0, 0], dc = [0, 0, 1, -1];
  for (let head = 0; head < qr.length; head++) {
    const r = qr[head], c = qc[head];
    for (let d = 0; d < 4; d++) {
      const nr = r + dr[d], nc = c + dc[d];
      if (nr >= 0 && nr < m && nc >= 0 && nc < n && height[nr][nc] === -1) {
        height[nr][nc] = height[r][c] + 1;
        qr.push(nr); qc.push(nc);
      }
    }
  }
  return height;
};

module.exports = { highestPeak };
