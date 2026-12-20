/**
 * @param {number[]} arr
 * @param {number} k
 * @return {boolean}
 */
var canArrange = function (arr, k) {
  const count = new Array(k).fill(0);
  for (const x of arr) count[((x % k) + k) % k]++;
  if (count[0] % 2 !== 0) return false;
  for (let r = 1; r <= Math.floor(k / 2); r++) {
    if (r === k - r) {
      if (count[r] % 2 !== 0) return false;
    } else if (count[r] !== count[k - r]) {
      return false;
    }
  }
  return true;
};

module.exports = { canArrange };
