/**
 * @param {string} s
 * @return {number}
 */
var countValidSubstrings = function (s) {
  let last = -1; // start of the latest "abc" that ends at or before r
  let total = 0;
  for (let r = 0; r < s.length; r++) {
    if (r >= 2 && s[r - 2] === "a" && s[r - 1] === "b" && s[r] === "c") last = r - 2;
    total += r - last; // valid starts are last+1 .. r
  }
  return total;
};

module.exports = { countValidSubstrings };
