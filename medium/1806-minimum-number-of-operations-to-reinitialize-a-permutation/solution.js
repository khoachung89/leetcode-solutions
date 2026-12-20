/**
 * @param {number} n
 * @return {number}
 */
var reinitializePermutation = function (n) {
  // follow where the value at position 1 moves; its cycle is the longest one
  const half = n / 2;
  let pos = 1, steps = 0;
  do {
    pos = pos < half ? 2 * pos : 2 * (pos - half) + 1;
    steps++;
  } while (pos !== 1);
  return steps;
};

module.exports = { reinitializePermutation };
