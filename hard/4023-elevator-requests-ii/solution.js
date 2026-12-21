/**
 * @param {number} n
 * @param {number} start
 * @param {number[]} requests
 * @return {number}
 */
var elevatorRequests = function (n, start, requests) {
  // The served floors always form an interval around start: interval DP on a line.
  const wanted = new Set(requests);
  const points = [...new Set([...requests, start])].sort((a, b) => a - b);
  const m = points.length;
  const pre = new Array(m + 1).fill(0);
  for (let i = 0; i < m; i++) pre[i + 1] = pre[i] + (wanted.has(points[i]) ? 1 : 0);
  const total = pre[m];
  const si = points.indexOf(start);
  // left[l] / right[l]: best cost with points[l .. l+len-1] served, standing at its left /
  // right end. Each second costs the number of requests still waiting.
  let left = new Array(m).fill(Infinity), right = new Array(m).fill(Infinity);
  left[si] = right[si] = 0;
  for (let len = 1; len < m; len++) {
    const newLeft = new Array(m).fill(Infinity), newRight = new Array(m).fill(Infinity);
    for (let l = Math.max(0, si - len + 1); l <= Math.min(si, m - len); l++) {
      const r = l + len - 1;
      const waiting = total - (pre[r + 1] - pre[l]);
      const options = [[points[l], left[l]], [points[r], right[l]]];
      for (const [pos, cost] of options) {
        if (cost === Infinity) continue;
        if (l > 0) newLeft[l - 1] = Math.min(newLeft[l - 1], cost + (pos - points[l - 1]) * waiting);
        if (r + 1 < m) newRight[l] = Math.min(newRight[l], cost + (points[r + 1] - pos) * waiting);
      }
    }
    left = newLeft;
    right = newRight;
  }
  return Math.min(left[0], right[0]);
};

module.exports = { elevatorRequests };
