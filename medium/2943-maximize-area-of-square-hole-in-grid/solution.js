/**
 * @param {number} n
 * @param {number} m
 * @param {number[]} hBars
 * @param {number[]} vBars
 * @return {number}
 */
var maximizeSquareHoleArea = function (n, m, hBars, vBars) {
  // Removing a run of k consecutive bars merges k + 1 unit cells.
  const widestGap = (bars) => {
    const b = [...bars].sort((x, y) => x - y);
    let best = 1, run = 1;
    for (let i = 1; i < b.length; i++) {
      run = b[i] === b[i - 1] + 1 ? run + 1 : 1;
      best = Math.max(best, run);
    }
    return best + 1;
  };
  const side = Math.min(widestGap(hBars), widestGap(vBars));
  return side * side;
};

module.exports = { maximizeSquareHoleArea };
