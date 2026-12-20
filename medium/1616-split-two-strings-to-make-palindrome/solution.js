/**
 * @param {string} a
 * @param {string} b
 * @return {boolean}
 */
var checkPalindromeFormation = function (a, b) {
  const isPal = (s, i, j) => {
    while (i < j && s[i] === s[j]) {
      i++;
      j--;
    }
    return i >= j;
  };
  const works = (x, y) => {
    // Try x's prefix + y's suffix: match x from the left against y from the right.
    let i = 0;
    let j = x.length - 1;
    while (i < j && x[i] === y[j]) {
      i++;
      j--;
    }
    // The unmatched middle x[i..j] or y[i..j] must itself be a palindrome.
    return isPal(x, i, j) || isPal(y, i, j);
  };
  return works(a, b) || works(b, a);
};

module.exports = { checkPalindromeFormation };
