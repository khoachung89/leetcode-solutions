/**
 * @param {string[]} stickers
 * @param {string} target
 * @return {number}
 */
var minStickers = function (stickers, target) {
  const n = target.length;
  const full = (1 << n) - 1;
  const t = Array.from(target, (ch) => ch.charCodeAt(0) - 97);
  // Letter counts of each sticker.
  const counts = stickers.map((s) => {
    const cnt = new Array(26).fill(0);
    for (const ch of s) cnt[ch.charCodeAt(0) - 97]++;
    return cnt;
  });

  // dp[mask]: fewest stickers that cover exactly the target positions in mask
  // (-1 = not reached). Masks only grow, so increasing order is a valid order.
  const dp = new Int32Array(1 << n).fill(-1);
  dp[0] = 0;
  for (let mask = 0; mask <= full; mask++) {
    if (dp[mask] < 0) continue;
    if (mask === full) break;
    // The first uncovered position must be covered by some sticker; trying
    // only stickers that have its letter avoids useless branches.
    let first = 0;
    while ((mask >> first) & 1) first++;
    const need = t[first];
    for (const cnt of counts) {
      if (cnt[need] === 0) continue;
      const left = cnt.slice();
      let nxt = mask;
      for (let i = 0; i < n; i++) {
        // greedily use the sticker's letters on uncovered positions
        if (!((nxt >> i) & 1) && left[t[i]] > 0) {
          left[t[i]]--;
          nxt |= 1 << i;
        }
      }
      if (dp[nxt] < 0 || dp[nxt] > dp[mask] + 1) dp[nxt] = dp[mask] + 1;
    }
  }
  return dp[full];
};

module.exports = { minStickers };
