/**
 * @param {number} x
 * @return {boolean}
 */
var isPalindrome = function (x) {
  // Negatives, and numbers ending in 0 (other than 0 itself), cannot be palindromes.
  if (x < 0 || (x % 10 === 0 && x !== 0)) return false;
  let reversedHalf = 0;
  while (x > reversedHalf) {
    // stop once we have reversed half of the digits
    reversedHalf = reversedHalf * 10 + (x % 10);
    x = Math.floor(x / 10);
  }
  // Even digit count: halves are equal. Odd: drop the middle digit from reversedHalf.
  return x === reversedHalf || x === Math.floor(reversedHalf / 10);
};

module.exports = { isPalindrome };
