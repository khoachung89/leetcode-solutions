/**
 * @param {string} s
 * @return {number}
 */
var minChanges = function (s) {
  // each aligned pair must become "00" or "11": one change fixes a mismatched pair
  let changes = 0;
  for (let i = 0; i < s.length; i += 2) if (s[i] !== s[i + 1]) changes++;
  return changes;
};

module.exports = { minChanges };
