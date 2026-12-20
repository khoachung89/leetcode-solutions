/**
 * @param {number} n
 * @param {number} k
 * @return {string}
 */
var getSmallestString = function (n, k) {
  // Fill from the right: each position takes as much value as it can (up to 'z'),
  // while leaving at least 1 for every position still to its left.
  const res = new Array(n).fill("a");
  k -= n; // every position holds at least 'a' (value 1)
  for (let i = n - 1; k > 0; i--) {
    const add = Math.min(25, k);
    res[i] = String.fromCharCode(97 + add);
    k -= add;
  }
  return res.join("");
};

module.exports = { getSmallestString };
