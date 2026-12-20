/**
 * @param {number} n
 * @return {number}
 */
var minimumBoxes = function (n) {
  // Largest full corner pyramid: k layers hold 1 + 3 + 6 + ... boxes.
  let k = 0, total = 0;
  while (total + ((k + 1) * (k + 2)) / 2 <= n) {
    k++;
    total += (k * (k + 1)) / 2;
  }
  let floor = (k * (k + 1)) / 2;
  let rest = n - total;
  // Each extra floor box j (j = 1, 2, ...) lets j more boxes stand in its diagonal column.
  let j = 0;
  while (rest > 0) {
    j++;
    floor++;
    rest -= j;
  }
  return floor;
};

module.exports = { minimumBoxes };
