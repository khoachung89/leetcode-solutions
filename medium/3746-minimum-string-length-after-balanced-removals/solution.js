/**
 * @param {string} s
 * @return {number}
 */
var minLengthAfterRemovals = function (s) {
  // every removal deletes as many 'a' as 'b', and while both letters remain
  // some adjacent "ab" or "ba" can always be removed
  let a = 0;
  for (const ch of s) if (ch === "a") a++;
  return Math.abs(a - (s.length - a));
};

module.exports = { minLengthAfterRemovals };
