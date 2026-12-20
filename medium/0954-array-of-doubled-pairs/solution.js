/**
 * @param {number[]} arr
 * @return {boolean}
 */
var canReorderDoubled = function (arr) {
  const count = new Map();
  for (const x of arr) count.set(x, (count.get(x) || 0) + 1);
  // Zeros can only pair with each other.
  if ((count.get(0) || 0) % 2 !== 0) return false;
  // The value with the smallest absolute value cannot be anyone's double,
  // so it must pair with its own double. Process values in that order.
  const keys = [...count.keys()].sort((a, b) => Math.abs(a) - Math.abs(b));
  for (const x of keys) {
    const c = count.get(x);
    if (x === 0 || c === 0) continue;
    const d = count.get(2 * x) || 0;
    if (d < c) return false;
    count.set(2 * x, d - c);
  }
  return true;
};

module.exports = { canReorderDoubled };
