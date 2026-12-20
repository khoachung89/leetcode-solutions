/**
 * @param {number[]} arr
 * @return {number}
 */
var maxChunksToSorted = function (arr) {
  // A chunk can close after index i exactly when the prefix maximum is i.
  let chunks = 0;
  let best = -1;
  for (let i = 0; i < arr.length; i++) {
    best = Math.max(best, arr[i]);
    if (best === i) chunks++;
  }
  return chunks;
};

module.exports = { maxChunksToSorted };
