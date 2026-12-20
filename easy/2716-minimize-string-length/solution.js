/**
 * @param {string} s
 * @return {number}
 */
var minimizedStringLength = function (s) {
  // every repeat of a character can be deleted, one copy of each always stays
  return new Set(s).size;
};

module.exports = { minimizedStringLength };
