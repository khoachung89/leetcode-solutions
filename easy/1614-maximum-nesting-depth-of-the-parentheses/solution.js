/**
 * @param {string} s
 * @return {number}
 */
var maxDepth = function (s) {
  let depth = 0; // number of currently open '('
  let best = 0;
  for (const ch of s) {
    if (ch === "(") {
      depth++;
      best = Math.max(best, depth);
    } else if (ch === ")") {
      depth--;
    }
  }
  return best;
};

module.exports = { maxDepth };
