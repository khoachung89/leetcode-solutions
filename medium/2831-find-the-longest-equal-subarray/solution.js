/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var longestEqualSubarray = function (nums, k) {
  const positions = new Map();
  nums.forEach((v, i) => {
    if (!positions.has(v)) positions.set(v, []);
    positions.get(v).push(i);
  });
  let best = 0;
  for (const pos of positions.values()) {
    let left = 0;
    for (let right = 0; right < pos.length; right++) {
      // Elements to delete between pos[left] and pos[right].
      while (pos[right] - pos[left] - (right - left) > k) left++;
      best = Math.max(best, right - left + 1);
    }
  }
  return best;
};

module.exports = { longestEqualSubarray };
