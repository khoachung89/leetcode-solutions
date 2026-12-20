/**
 * @param {number[]} row
 * @return {number}
 */
var minSwapsCouples = function (row) {
  row = row.slice();
  const pos = new Array(row.length); // pos[person] = seat index
  row.forEach((person, seat) => (pos[person] = seat));
  let swaps = 0;
  for (let i = 0; i < row.length; i += 2) {
    const partner = row[i] ^ 1; // couples are (0, 1), (2, 3), ...
    const j = pos[partner];
    if (j !== i + 1) {
      const other = row[i + 1];
      row[i + 1] = partner;
      row[j] = other;
      pos[partner] = i + 1;
      pos[other] = j;
      swaps++;
    }
  }
  return swaps;
};

module.exports = { minSwapsCouples };
