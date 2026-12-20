/**
 * @param {number[]} nums
 * @return {number}
 */
var specialArray = function (nums) {
  const n = nums.length;
  // count[v] = how many values equal v, with every value above n lumped into count[n].
  const count = new Array(n + 1).fill(0);
  for (const v of nums) count[Math.min(v, n)]++;
  let atLeast = 0; // how many values are >= x
  for (let x = n; x >= 0; x--) {
    atLeast += count[x];
    if (atLeast === x) return x;
  }
  return -1;
};

module.exports = { specialArray };
