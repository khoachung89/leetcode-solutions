/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number}
 */
var minZeroArray = function (nums, queries) {
  let answer = 0;
  for (let i = 0; i < nums.length; i++) {
    const target = nums[i];
    if (target === 0) continue;
    // reach[s] is true when sum s can be removed from nums[i]
    const reach = new Uint8Array(target + 1);
    reach[0] = 1;
    let earliest = -1;
    for (let k = 0; k < queries.length && earliest === -1; k++) {
      const [l, r, val] = queries[k];
      if (i < l || i > r) continue;
      for (let s = target; s >= val; s--) if (reach[s - val]) reach[s] = 1;
      if (reach[target]) earliest = k + 1;
    }
    if (earliest === -1) return -1;
    answer = Math.max(answer, earliest);
  }
  return answer;
};

module.exports = { minZeroArray };
