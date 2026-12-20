/**
 * @param {number} n
 * @param {number[][]} dislikes
 * @return {boolean}
 */
var possibleBipartition = function (n, dislikes) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [a, b] of dislikes) {
    adj[a].push(b);
    adj[b].push(a);
  }
  const color = new Array(n + 1).fill(0); // 0 = not placed yet, 1 / -1 = the two groups
  for (let start = 1; start <= n; start++) {
    if (color[start]) continue;
    color[start] = 1;
    const queue = [start];
    for (let head = 0; head < queue.length; head++) {
      const u = queue[head];
      for (const v of adj[u]) {
        if (color[v] === color[u]) return false; // two people who dislike each other in one group
        if (color[v] === 0) {
          color[v] = -color[u];
          queue.push(v);
        }
      }
    }
  }
  return true;
};

module.exports = { possibleBipartition };
