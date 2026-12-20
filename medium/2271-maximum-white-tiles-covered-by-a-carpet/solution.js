/**
 * @param {number[][]} tiles
 * @param {number} carpetLen
 * @return {number}
 */
var maximumWhiteTiles = function (tiles, carpetLen) {
  const t = tiles.map((x) => [x[0], x[1]]).sort((a, b) => a[0] - b[0]);
  const n = t.length;
  let best = 0;
  let covered = 0; // tiles fully covered: t[i..j-1]
  let j = 0;
  for (let i = 0; i < n; i++) {
    // Lay the carpet starting at the left end of tile i.
    const last = t[i][0] + carpetLen - 1;
    while (j < n && t[j][1] <= last) {
      covered += t[j][1] - t[j][0] + 1;
      j++;
    }
    const partial = j < n ? Math.max(0, last - t[j][0] + 1) : 0;
    best = Math.max(best, covered + partial);
    if (best >= carpetLen) return carpetLen;
    // Slide the start to the next tile: drop tile i from the window.
    if (j > i) covered -= t[i][1] - t[i][0] + 1;
    else j = i + 1;
  }
  return best;
};

module.exports = { maximumWhiteTiles };
