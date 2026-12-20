/**
 * @param {number} n
 * @return {number}
 */
var climbStairs = function (n) {
  // prev = ways to reach step i - 2, cur = ways to reach step i - 1.
  let prev = 1; // step 0
  let cur = 1; // step 1
  for (let i = 2; i <= n; i++) {
    const next = prev + cur;
    prev = cur;
    cur = next;
  }
  return cur;
};

module.exports = { climbStairs };
