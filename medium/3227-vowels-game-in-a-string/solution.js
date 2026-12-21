/**
 * @param {string} s
 * @return {boolean}
 */
var doesAliceWin = function (s) {
  // with v vowels: v odd -> Alice takes all; v even > 0 -> she leaves exactly one
  return /[aeiou]/.test(s);
};

module.exports = { doesAliceWin };
