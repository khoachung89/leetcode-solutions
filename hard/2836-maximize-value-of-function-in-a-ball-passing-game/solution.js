/**
 * @param {number[]} receiver
 * @param {number} k
 * @return {number}
 */
var getMaxFunctionValue = function (receiver, k) {
  const n = receiver.length;
  // jump[x]: holder 2^b passes after x; gain[x]: ids that receive the ball on the way.
  // Every sum stays below 2^53, so plain numbers are exact.
  let jump = Int32Array.from(receiver);
  let gain = Float64Array.from(receiver);
  const pos = new Int32Array(n);
  const acc = new Float64Array(n);
  for (let x = 0; x < n; x++) {
    pos[x] = x;
    acc[x] = x;
  }
  let rem = k;
  while (rem > 0) {
    if (rem % 2 === 1) {
      for (let x = 0; x < n; x++) {
        acc[x] += gain[pos[x]];
        pos[x] = jump[pos[x]];
      }
    }
    rem = Math.floor(rem / 2);
    if (rem > 0) {
      // Double the step: 2^(b+1) passes = 2^b passes, then 2^b more.
      const g2 = new Float64Array(n);
      const j2 = new Int32Array(n);
      for (let x = 0; x < n; x++) {
        g2[x] = gain[x] + gain[jump[x]];
        j2[x] = jump[jump[x]];
      }
      gain = g2;
      jump = j2;
    }
  }
  let best = 0;
  for (let x = 0; x < n; x++) best = Math.max(best, acc[x]);
  return best;
};

module.exports = { getMaxFunctionValue };
