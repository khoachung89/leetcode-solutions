/**
 * @param {number[]} arr
 * @return {number}
 */
var numOfSubarrays = function (arr) {
  const MOD = 1_000_000_007;
  let even = 1; // prefix sums seen so far by parity (the empty prefix is even)
  let odd = 0;
  let parity = 0;
  let total = 0;
  for (const x of arr) {
    parity ^= x & 1;
    if (parity) {
      total += even; // odd prefix pairs with every earlier even prefix
      odd++;
    } else {
      total += odd;
      even++;
    }
    total %= MOD;
  }
  return total;
};

module.exports = { numOfSubarrays };
