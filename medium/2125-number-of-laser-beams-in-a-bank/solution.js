/**
 * @param {string[]} bank
 * @return {number}
 */
var numberOfBeams = function (bank) {
  let total = 0;
  let prev = 0; // devices on the last row that had any
  for (const row of bank) {
    let cur = 0;
    for (const ch of row) if (ch === "1") cur++;
    if (cur > 0) {
      total += prev * cur; // every pair between consecutive non-empty rows
      prev = cur;
    }
  }
  return total;
};

module.exports = { numberOfBeams };
