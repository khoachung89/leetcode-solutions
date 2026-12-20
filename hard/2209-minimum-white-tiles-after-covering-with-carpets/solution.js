/**
 * @param {string} floor
 * @param {number} numCarpets
 * @param {number} carpetLen
 * @return {number}
 */
var minimumWhiteTiles = function (floor, numCarpets, carpetLen) {
  const n = floor.length;
  if (numCarpets * carpetLen >= n) return 0;
  // prev[i]: fewest visible white tiles in floor[0..i) using j - 1 carpets.
  let prev = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) prev[i] = prev[i - 1] + (floor[i - 1] === "1" ? 1 : 0);
  for (let j = 0; j < numCarpets; j++) {
    const cur = new Array(n + 1).fill(0);
    for (let i = 1; i <= n; i++) {
      const skip = cur[i - 1] + (floor[i - 1] === "1" ? 1 : 0); // tile i-1 left uncovered
      const cover = prev[Math.max(0, i - carpetLen)]; // a carpet ends at tile i-1
      cur[i] = Math.min(skip, cover);
    }
    prev = cur;
  }
  return prev[n];
};

module.exports = { minimumWhiteTiles };
