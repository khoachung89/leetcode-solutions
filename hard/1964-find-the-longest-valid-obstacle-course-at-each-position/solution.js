/**
 * @param {number[]} obstacles
 * @return {number[]}
 */
var longestObstacleCourseAtEachPosition = function (obstacles) {
  // tails[L - 1] = smallest last height of a non-decreasing course of length L
  const tails = [];
  const ans = new Array(obstacles.length);
  for (let k = 0; k < obstacles.length; k++) {
    const h = obstacles[k];
    let lo = 0;
    let hi = tails.length; // first tail strictly greater than h
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (tails[mid] <= h) lo = mid + 1;
      else hi = mid;
    }
    if (lo === tails.length) tails.push(h);
    else tails[lo] = h;
    ans[k] = lo + 1;
  }
  return ans;
};

module.exports = { longestObstacleCourseAtEachPosition };
