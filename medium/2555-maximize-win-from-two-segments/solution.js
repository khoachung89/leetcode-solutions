/**
 * @param {number[]} prizePositions
 * @param {number} k
 * @return {number}
 */
var maximizeWin = function (prizePositions, k) {
  const n = prizePositions.length;
  const best = new Int32Array(n + 1);
  let ans = 0;
  let left = 0;
  for (let right = 0; right < n; right++) {
    while (prizePositions[right] - prizePositions[left] > k) left++;
    const window = right - left + 1;
    ans = Math.max(ans, window + best[left]);
    best[right + 1] = Math.max(best[right], window);
  }
  return ans;
};

module.exports = { maximizeWin };
