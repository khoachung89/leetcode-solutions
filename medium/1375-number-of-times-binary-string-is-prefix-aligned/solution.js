/**
 * @param {number[]} flips
 * @return {number}
 */
var numTimesAllBlue = function (flips) {
  // After step i the prefix is aligned exactly when the largest flipped
  // position equals the number of flips so far (i + 1).
  let count = 0;
  let highest = 0;
  for (let i = 0; i < flips.length; i++) {
    highest = Math.max(highest, flips[i]);
    if (highest === i + 1) count++;
  }
  return count;
};

module.exports = { numTimesAllBlue };
