/**
 * @param {string} s
 * @return {number}
 */
var minSwaps = function (s) {
  // count the ']' that find no '[' to their left; each swap fixes two of them
  let open = 0;
  let unmatched = 0;
  for (const c of s) {
    if (c === "[") open++;
    else if (open > 0) open--;
    else unmatched++;
  }
  return Math.floor((unmatched + 1) / 2);
};

module.exports = { minSwaps };
