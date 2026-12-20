/**
 * @param {number[][]} cuboids
 * @return {number}
 */
var maxHeight = function (cuboids) {
  // Rotate every cuboid so its largest side is the height, then sort.
  const boxes = cuboids.map((c) => [...c].sort((p, q) => p - q));
  boxes.sort((p, q) => p[0] - q[0] || p[1] - q[1] || p[2] - q[2]);
  const n = boxes.length;
  const dp = new Array(n).fill(0); // dp[i] = tallest stack whose top box is boxes[i]
  let best = 0;
  for (let i = 0; i < n; i++) {
    const [a, b, c] = boxes[i];
    dp[i] = c;
    for (let j = 0; j < i; j++) {
      const [x, y, z] = boxes[j];
      if (x <= a && y <= b && z <= c) dp[i] = Math.max(dp[i], dp[j] + c);
    }
    best = Math.max(best, dp[i]);
  }
  return best;
};

module.exports = { maxHeight };
