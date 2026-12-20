/**
 * @param {string} s
 * @return {boolean}
 */
var checkOnesSegment = function (s) {
  // s starts with '1'; a second block of ones must follow some '0',
  // so a '0' followed by '1' is exactly what breaks the rule.
  return !s.includes("01");
};

module.exports = { checkOnesSegment };
