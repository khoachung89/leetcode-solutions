/**
 * @param {number} m
 * @param {number} n
 * @param {number} introvertsCount
 * @param {number} extrovertsCount
 * @return {number}
 */
var getMaxGridHappiness = function (m, n, introvertsCount, extrovertsCount) {
  // Cell states: 0 empty, 1 introvert, 2 extrovert.
  const base = [0, 120, 40];
  // pair[a][b]: total change for both people when a and b are neighbours.
  const pair = [[0, 0, 0], [0, -60, -10], [0, -10, 40]];
  const top = 3 ** (n - 1);
  const full = 3 ** n;
  const cells = m * n;
  const I = introvertsCount + 1;
  const E = extrovertsCount + 1;
  const memo = new Int32Array(cells * full * I * E).fill(-1);

  // mask holds the last n cells in base 3; the oldest digit is the cell above.
  const dfs = (pos, mask, ic, ec) => {
    if (pos === cells || (ic === 0 && ec === 0)) return 0;
    const key = ((pos * full + mask) * I + ic) * E + ec;
    if (memo[key] !== -1) return memo[key];
    const up = Math.floor(mask / top);
    const left = pos % n ? mask % 3 : 0;
    let best = dfs(pos + 1, (mask * 3) % full, ic, ec); // leave empty
    if (ic > 0) {
      const gain = base[1] + pair[1][up] + pair[1][left];
      best = Math.max(best, gain + dfs(pos + 1, (mask * 3 + 1) % full, ic - 1, ec));
    }
    if (ec > 0) {
      const gain = base[2] + pair[2][up] + pair[2][left];
      best = Math.max(best, gain + dfs(pos + 1, (mask * 3 + 2) % full, ic, ec - 1));
    }
    memo[key] = best;
    return best;
  };

  return dfs(0, 0, introvertsCount, extrovertsCount);
};

module.exports = { getMaxGridHappiness };
