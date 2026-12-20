/**
 * @param {string} input
 * @return {number}
 */
var lengthLongestPath = function (input) {
  // prefix[d] = length of the path to the current directory at depth d,
  // including the trailing slash.
  const prefix = [0];
  let best = 0;
  for (const line of input.split("\n")) {
    let depth = 0;
    while (line[depth] === "\t") depth++;
    const len = line.length - depth;
    if (line.indexOf(".", depth) !== -1) {
      best = Math.max(best, prefix[depth] + len);
    } else {
      prefix.length = depth + 1;
      prefix.push(prefix[depth] + len + 1);
    }
  }
  return best;
};

module.exports = { lengthLongestPath };
