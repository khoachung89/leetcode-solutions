/**
 * @param {string} s
 * @return {number}
 */
var countSegments = function (s) {
  let count = 0;
  for (let i = 0; i < s.length; i++) {
    // a segment starts at a non-space whose left neighbour is a space (or nothing)
    if (s[i] !== " " && (i === 0 || s[i - 1] === " ")) count++;
  }
  return count;
};

module.exports = { countSegments };
