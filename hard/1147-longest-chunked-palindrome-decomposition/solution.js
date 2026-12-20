/**
 * @param {string} text
 * @return {number}
 */
var longestDecomposition = function (text) {
  // Greedy from both ends: peel off the shortest prefix that equals the suffix
  // of the same length, count it twice, and repeat on what is left in the middle.
  let i = 0;
  let j = text.length; // remaining middle is text[i, j)
  let chunks = 0;
  while (i < j) {
    let len = 1;
    while (2 * len <= j - i && text.substring(i, i + len) !== text.substring(j - len, j)) len++;
    if (2 * len > j - i) return chunks + 1; // no matching pair: the whole middle is one chunk
    chunks += 2;
    i += len;
    j -= len;
  }
  return chunks;
};

module.exports = { longestDecomposition };
