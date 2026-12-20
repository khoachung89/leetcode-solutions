/**
 * @param {number[]} nums
 * @param {number} start
 * @param {number} goal
 * @return {number}
 */
var minimumOperations = function (nums, start, goal) {
  const seen = new Array(1001).fill(false);
  seen[start] = true;
  let level = [start];
  let steps = 0;
  while (level.length > 0) {
    steps++;
    const next = [];
    for (const x of level) {
      for (const num of nums) {
        for (const y of [x + num, x - num, x ^ num]) {
          if (y === goal) return steps;
          if (y >= 0 && y <= 1000 && !seen[y]) {
            seen[y] = true;
            next.push(y);
          }
        }
      }
    }
    level = next;
  }
  return -1;
};

module.exports = { minimumOperations };
