/**
 * @param {number} n
 * @param {number[][]} conflictingPairs
 * @return {number}
 */
var maxSubarrays = function (n, conflictingPairs) {
  const byRight = Array.from({ length: n + 1 }, () => []);
  conflictingPairs.forEach(([a, b], idx) => {
    if (a > b) [a, b] = [b, a];
    byRight[b].push([a, idx]);
  });
  const gain = new Array(conflictingPairs.length).fill(0);
  let top1 = 0, top1Idx = -1, top2 = 0; // two largest left ends among pairs with b <= r
  let base = 0;
  for (let r = 1; r <= n; r++) {
    for (const [a, idx] of byRight[r]) {
      if (a > top1) {
        top2 = top1;
        top1 = a;
        top1Idx = idx;
      } else if (a > top2) {
        top2 = a;
      }
    }
    base += r - top1; // valid starts are top1 + 1 .. r
    if (top1Idx >= 0) gain[top1Idx] += top1 - top2; // extra starts if that pair is removed
  }
  return base + gain.reduce((a, b) => Math.max(a, b));
};

module.exports = { maxSubarrays };
