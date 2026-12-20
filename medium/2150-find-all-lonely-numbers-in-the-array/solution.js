function findLonely(nums) {
  const count = new Map();
  for (const x of nums) count.set(x, (count.get(x) || 0) + 1);
  // lonely: seen exactly once, and neither neighbour value is present
  const result = [];
  for (const [x, c] of count) {
    if (c === 1 && !count.has(x - 1) && !count.has(x + 1)) result.push(x);
  }
  return result;
}

module.exports = { findLonely };
