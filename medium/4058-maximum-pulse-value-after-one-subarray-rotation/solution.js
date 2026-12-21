/**
 * @param {number[]} nums
 * @return {number}
 */
var maxValue = function (nums) {
  // w[t] = +nums[t] at even t, -nums[t] at odd t; W[t] = w[0] + ... + w[t-1].
  // Left-rotating nums[l..r] changes the pulse by
  //   -2 * (W[r+1] - W[l+1]) + (sign(r) - sign(l)) * nums[l].
  const bestSame = [-Infinity, -Infinity]; // best 2*W[l+1] over l of each parity
  let bestOddL = -Infinity;  // best 2*W[l+1] + 2*nums[l] over odd l (used by even r)
  let bestEvenL = -Infinity; // best 2*W[l+1] - 2*nums[l] over even l (used by odd r)
  let W = 0;    // W[r]
  let gain = 0; // doing nothing is allowed
  for (let r = 0; r < nums.length; r++) {
    const x = nums[r], p = r % 2;
    const W1 = W + (p === 0 ? x : -x); // W[r+1]
    if (r > 0) {
      const cand = Math.max(bestSame[p], p === 0 ? bestOddL : bestEvenL);
      gain = Math.max(gain, cand - 2 * W1);
    }
    bestSame[p] = Math.max(bestSame[p], 2 * W1);
    if (p === 1) bestOddL = Math.max(bestOddL, 2 * W1 + 2 * x);
    else bestEvenL = Math.max(bestEvenL, 2 * W1 - 2 * x);
    W = W1;
  }
  return W + gain;
};

module.exports = { maxValue };
