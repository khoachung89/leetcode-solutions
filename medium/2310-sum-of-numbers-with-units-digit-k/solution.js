/**
 * @param {number} num
 * @param {number} k
 * @return {number}
 */
var minimumNumbers = function (num, k) {
  if (num === 0) return 0; // the empty set sums to 0
  // with i numbers, their units digits add to i*k; the rest is free multiples of 10
  for (let i = 1; i <= 10; i++) {
    if (i * k > num) break;
    if ((num - i * k) % 10 === 0) return i;
  }
  return -1;
};

module.exports = { minimumNumbers };
