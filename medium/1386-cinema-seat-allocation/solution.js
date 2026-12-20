/**
 * @param {number} n
 * @param {number[][]} reservedSeats
 * @return {number}
 */
var maxNumberOfFamilies = function (n, reservedSeats) {
  // Only seats 2..9 matter; keep them per row as bits 2..9 of a mask.
  const rows = new Map();
  for (const [r, c] of reservedSeats) {
    const bit = c >= 2 && c <= 9 ? 1 << c : 0;
    rows.set(r, (rows.get(r) || 0) | bit);
  }
  const left = 0b1111 << 2; // seats 2-5
  const middle = 0b1111 << 4; // seats 4-7
  const right = 0b1111 << 6; // seats 6-9
  let total = 2 * (n - rows.size); // untouched rows hold two families
  for (const mask of rows.values()) {
    if ((mask & left) === 0 && (mask & right) === 0) total += 2;
    else if ((mask & left) === 0 || (mask & middle) === 0 || (mask & right) === 0) total += 1;
  }
  return total;
};

module.exports = { maxNumberOfFamilies };
