/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumDistance = function (nums) {
  // for sorted indices i < j < k the distance is 2 * (k - i),
  // so only three consecutive occurrences of a value matter
  const positions = new Map();
  nums.forEach((x, i) => {
    if (!positions.has(x)) positions.set(x, []);
    positions.get(x).push(i);
  });
  let best = -1;
  for (const idx of positions.values()) {
    for (let t = 2; t < idx.length; t++) {
      const d = 2 * (idx[t] - idx[t - 2]);
      if (best < 0 || d < best) best = d;
    }
  }
  return best;
};

module.exports = { minimumDistance };
