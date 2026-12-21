/**
 * @param {number[]} nums
 * @return {number}
 */
var minMirrorPairDistance = function (nums) {
  const last = new Map(); // reverse(nums[i]) -> latest index i
  let best = -1;
  for (let j = 0; j < nums.length; j++) {
    const x = nums[j];
    if (last.has(x)) {
      const d = j - last.get(x);
      if (best === -1 || d < best) best = d;
    }
    last.set(Number(String(x).split("").reverse().join("")), j);
  }
  return best;
};

module.exports = { minMirrorPairDistance };
