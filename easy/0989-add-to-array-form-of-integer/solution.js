/**
 * @param {number[]} num
 * @param {number} k
 * @return {number[]}
 */
var addToArrayForm = function (num, k) {
  // Grade-school addition from the right; k itself acts as the running carry.
  const result = [];
  let i = num.length - 1;
  while (i >= 0 || k > 0) {
    if (i >= 0) k += num[i--];
    result.push(k % 10);
    k = Math.floor(k / 10);
  }
  return result.reverse();
};

module.exports = { addToArrayForm };
