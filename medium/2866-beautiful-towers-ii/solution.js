/**
 * @param {number[]} maxHeights
 * @return {number}
 */
var maximumSumOfHeights = function (maxHeights) {
  const h = maxHeights;
  const n = h.length;

  // left[i]: best sum on 0..i, non-decreasing, with tower i at h[i]. Sums stay below 2^53.
  const left = new Array(n).fill(0);
  let stack = []; // indices with strictly increasing heights
  for (let i = 0; i < n; i++) {
    while (stack.length && h[stack[stack.length - 1]] >= h[i]) stack.pop();
    const j = stack.length ? stack[stack.length - 1] : -1;
    left[i] = (j >= 0 ? left[j] : 0) + h[i] * (i - j);
    stack.push(i);
  }

  const right = new Array(n).fill(0);
  stack = [];
  for (let i = n - 1; i >= 0; i--) {
    while (stack.length && h[stack[stack.length - 1]] >= h[i]) stack.pop();
    const j = stack.length ? stack[stack.length - 1] : n;
    right[i] = (j < n ? right[j] : 0) + h[i] * (j - i);
    stack.push(i);
  }

  let best = 0;
  for (let i = 0; i < n; i++) best = Math.max(best, left[i] + right[i] - h[i]);
  return best;
};

module.exports = { maximumSumOfHeights };
