/**
 * @param {number[]} positions
 * @param {number[]} healths
 * @param {string} directions
 * @return {number[]}
 */
var survivedRobotsHealths = function (positions, healths, directions) {
  const h = healths.slice();
  const order = positions.map((_, i) => i).sort((a, b) => positions[a] - positions[b]);
  const stack = []; // indices of right-moving robots still alive, left to right
  for (const i of order) {
    if (directions[i] === "R") {
      stack.push(i);
      continue;
    }
    while (h[i] > 0 && stack.length > 0) {
      const j = stack[stack.length - 1];
      if (h[j] < h[i]) {
        stack.pop();
        h[j] = 0;
        h[i]--;
      } else if (h[j] > h[i]) {
        h[i] = 0;
        h[j]--;
      } else {
        stack.pop();
        h[i] = 0;
        h[j] = 0;
      }
    }
  }
  return h.filter((v) => v > 0);
};

module.exports = { survivedRobotsHealths };
