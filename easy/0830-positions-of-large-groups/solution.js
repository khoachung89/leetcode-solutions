/**
 * @param {string} s
 * @return {number[][]}
 */
var largeGroupPositions = function (s) {
  const result = [];
  let start = 0;
  for (let i = 1; i <= s.length; i++) {
    // A group ends at the end of the string or where the letter changes.
    if (i === s.length || s[i] !== s[start]) {
      if (i - start >= 3) result.push([start, i - 1]);
      start = i;
    }
  }
  return result;
};

module.exports = { largeGroupPositions };
