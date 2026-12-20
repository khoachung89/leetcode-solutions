/**
 * @param {number[]} g
 * @param {number[]} s
 * @return {number}
 */
var findContentChildren = function (g, s) {
  g.sort((a, b) => a - b);
  s.sort((a, b) => a - b);
  let child = 0;
  // Hand out cookies from smallest to largest; each cookie goes to the least greedy child left
  // if it is big enough, otherwise it is too small for every remaining child and is skipped.
  for (const size of s) {
    if (child < g.length && size >= g[child]) child++;
  }
  return child;
};

module.exports = { findContentChildren };
