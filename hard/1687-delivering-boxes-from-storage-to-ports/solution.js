/**
 * @param {number[][]} boxes
 * @param {number} portsCount
 * @param {number} maxBoxes
 * @param {number} maxWeight
 * @return {number}
 */
var boxDelivering = function (boxes, portsCount, maxBoxes, maxWeight) {
  const n = boxes.length;
  // Boxes are 1-indexed below. weight[i]: total weight of boxes 1..i.
  // change[i]: how many times the port changes between consecutive boxes in 1..i.
  const weight = new Array(n + 1).fill(0);
  const change = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    weight[i] = weight[i - 1] + boxes[i - 1][1];
    change[i] = change[i - 1] + (i > 1 && boxes[i - 1][0] !== boxes[i - 2][0] ? 1 : 0);
  }

  // One trip with boxes j+1..i costs 2 + change[i] - change[j+1], so
  // dp[i] = change[i] + 2 + min over allowed j of (dp[j] - change[j+1]).
  const dp = new Array(n + 1).fill(0);
  const g = (j) => dp[j] - change[j + 1];
  const window = new Array(n + 1); // deque of j, g increasing from head to tail
  let head = 0;
  let tail = 0;
  for (let i = 1; i <= n; i++) {
    const j = i - 1;
    while (tail > head && g(window[tail - 1]) >= g(j)) tail--;
    window[tail++] = j;
    while (i - window[head] > maxBoxes || weight[i] - weight[window[head]] > maxWeight) head++;
    dp[i] = g(window[head]) + change[i] + 2;
  }
  return dp[n];
};

module.exports = { boxDelivering };
