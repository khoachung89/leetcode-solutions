/**
 * @param {string} tiles
 * @return {number}
 */
var numTilePossibilities = function (tiles) {
  const counts = new Array(26).fill(0);
  for (const ch of tiles) counts[ch.charCodeAt(0) - 65]++;

  // Number of non-empty sequences that can still be appended.
  const dfs = () => {
    let total = 0;
    for (let c = 0; c < 26; c++) {
      if (counts[c] > 0) {
        counts[c]--;
        total += 1 + dfs(); // the sequence ending here, plus all longer ones
        counts[c]++;
      }
    }
    return total;
  };

  return dfs();
};

module.exports = { numTilePossibilities };
