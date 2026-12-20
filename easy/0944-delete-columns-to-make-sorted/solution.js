/**
 * @param {string[]} strs
 * @return {number}
 */
var minDeletionSize = function (strs) {
  let deleted = 0;
  for (let c = 0; c < strs[0].length; c++) {
    for (let r = 1; r < strs.length; r++) {
      if (strs[r][c] < strs[r - 1][c]) { // this column goes down somewhere
        deleted++;
        break;
      }
    }
  }
  return deleted;
};

module.exports = { minDeletionSize };
