/**
 * @param {number} n
 * @return {number}
 */
var punishmentNumber = function (n) {
  // Can the digits of num be cut into pieces that sum to target?
  const canSplit = (num, target) => {
    if (num === target) return true;
    if (target < 0 || num < target) return false;
    for (let p = 10; p <= num; p *= 10) {
      // Last piece = num % p, the rest = floor(num / p).
      if (canSplit(Math.floor(num / p), target - (num % p))) return true;
    }
    return false;
  };
  let total = 0;
  for (let i = 1; i <= n; i++) if (canSplit(i * i, i)) total += i * i;
  return total;
};

module.exports = { punishmentNumber };
