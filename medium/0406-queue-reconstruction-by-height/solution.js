/**
 * @param {number[][]} people
 * @return {number[][]}
 */
var reconstructQueue = function (people) {
  // Tallest first; among equal heights, smaller k first.
  const sorted = [...people].sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  const queue = [];
  for (const p of sorted) queue.splice(p[1], 0, p);
  return queue;
};

module.exports = { reconstructQueue };
