/**
 * @param {string} s
 * @return {boolean}
 */
var validPalindrome = function (s) {
  const isPal = (i, j) => {
    while (i < j) {
      if (s[i] !== s[j]) return false;
      i++;
      j--;
    }
    return true;
  };
  let i = 0;
  let j = s.length - 1;
  while (i < j) {
    // First mismatch: one of these two characters must go. Try both.
    if (s[i] !== s[j]) return isPal(i + 1, j) || isPal(i, j - 1);
    i++;
    j--;
  }
  return true;
};

module.exports = { validPalindrome };
