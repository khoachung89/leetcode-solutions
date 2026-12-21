/**
 * @param {number[]} nums
 * @return {number}
 */
var minOperations = function (nums) {
  const top = Math.max(...nums);
  // spf[v] = smallest prime factor of v (spf[1] = 1).
  const spf = new Int32Array(top + 1);
  for (let v = 0; v <= top; v++) spf[v] = v;
  for (let i = 2; i * i <= top; i++) {
    if (spf[i] !== i) continue;
    for (let j = i * i; j <= top; j += i) if (spf[j] === j) spf[j] = i;
  }
  let ops = 0;
  for (let i = nums.length - 2; i >= 0; i--) {
    if (nums[i] > nums[i + 1]) {
      // One operation turns v into v / (largest proper divisor) = spf[v].
      nums[i] = spf[nums[i]];
      if (nums[i] > nums[i + 1]) return -1;
      ops++;
    }
  }
  return ops;
};

module.exports = { minOperations };
