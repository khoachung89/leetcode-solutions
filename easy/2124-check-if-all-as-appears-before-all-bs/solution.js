/**
 * @param {string} s
 * @return {boolean}
 */
var checkString = function (s) {
  // Valid exactly when no 'a' comes right after a 'b'.
  return !s.includes("ba");
};

module.exports = { checkString };
