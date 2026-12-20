/**
 * @param {number[]} nums
 * @return {number}
 */
var minMaxGame = function (nums) {
  const a = nums.slice();
  let n = a.length;
  while (n > 1) {
    const half = n >> 1;
    for (let i = 0; i < half; i++) {
      const x = a[2 * i];
      const y = a[2 * i + 1];
      // even slots keep the smaller of the pair, odd slots the larger
      a[i] = i % 2 === 0 ? Math.min(x, y) : Math.max(x, y);
    }
    n = half;
  }
  return a[0];
};

module.exports = { minMaxGame };
