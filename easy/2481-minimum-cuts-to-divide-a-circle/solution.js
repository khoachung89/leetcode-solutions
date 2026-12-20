/**
 * @param {number} n
 * @return {number}
 */
var numberOfCuts = function (n) {
  if (n === 1) return 0; // the whole circle is already one slice
  // A diameter makes two slices at once; an odd count needs radius cuts only.
  return n % 2 === 0 ? n / 2 : n;
};

module.exports = { numberOfCuts };
