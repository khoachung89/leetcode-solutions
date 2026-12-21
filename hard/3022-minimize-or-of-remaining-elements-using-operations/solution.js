/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minOrAfterOperations = function (nums, k) {
  let zeroMask = 0; // bits we have managed to force to 0 in the final OR
  let answer = 0;
  for (let bit = 29; bit >= 0; bit--) {
    const trial = zeroMask | (1 << bit);
    // Greedily cut the array into groups whose AND clears every bit of trial.
    // Each element merged into an unfinished group costs one operation.
    let ops = 0;
    let cur = trial;
    for (const v of nums) {
      cur &= v & trial;
      if (cur !== 0) ops++;
      else cur = trial; // group finished, start a new one
    }
    if (ops <= k) zeroMask = trial;
    else answer |= 1 << bit;
  }
  return answer;
};

module.exports = { minOrAfterOperations };
