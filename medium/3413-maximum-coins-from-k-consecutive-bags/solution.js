// best window [l, l + k - 1] that starts at the left end of some segment
const bestFromLeftEnds = (segs, k) => {
  segs.sort((a, b) => a[0] - b[0]);
  const n = segs.length;
  let ans = 0, cur = 0; // cur: coins of the whole segments i..j-1
  let j = 0;
  for (let i = 0; i < n; i++) {
    const [l, r, c] = segs[i];
    const end = l + k - 1;
    if (j < i) {
      j = i;
      cur = 0;
    }
    while (j < n && segs[j][1] <= end) {
      cur += (segs[j][1] - segs[j][0] + 1) * segs[j][2];
      j++;
    }
    const part = j < n && segs[j][0] <= end ? (end - segs[j][0] + 1) * segs[j][2] : 0;
    ans = Math.max(ans, cur + part);
    if (j > i) cur -= (r - l + 1) * c; // segment i leaves the window
  }
  return ans;
};

/**
 * @param {number[][]} coins
 * @param {number} k
 * @return {number}
 */
var maximumCoins = function (coins, k) {
  // an optimal window can be slid until it starts at a segment's left end or ends at
  // a segment's right end; mirror the line to handle the second case the same way
  const mirrored = coins.map(([l, r, c]) => [-r, -l, c]);
  return Math.max(bestFromLeftEnds(coins.map((s) => s.slice()), k), bestFromLeftEnds(mirrored, k));
};

module.exports = { maximumCoins };
