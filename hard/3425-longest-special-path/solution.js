/**
 * @param {number[][]} edges
 * @param {number[]} nums
 * @return {number[]}
 */
var longestSpecialPath = function (edges, nums) {
  const n = nums.length;
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) {
    adj[u].push([v, w]);
    adj[v].push([u, w]);
  }
  const maxVal = Math.max(...nums);
  const last = new Int32Array(maxVal + 1).fill(-1); // value -> depth of latest occurrence on the path
  const dist = new Array(n).fill(0); // dist[d]: distance from the root to the path node at depth d
  let bestLen = 0, bestNodes = 1;

  // Frames: node, parent, depth, window top, saved last depth, next edge index.
  const stack = [[0, -1, 0, 0, last[nums[0]], 0]];
  last[nums[0]] = 0;
  while (stack.length) {
    const frame = stack[stack.length - 1];
    const [node, parent, depth, top] = frame;
    if (frame[5] < adj[node].length) {
      const [child, w] = adj[node][frame[5]++];
      if (child === parent) continue;
      const d = depth + 1;
      dist[d] = dist[depth] + w;
      const prev = last[nums[child]];
      const childTop = Math.max(top, prev + 1); // the window may not contain the value twice
      last[nums[child]] = d;
      const length = dist[d] - dist[childTop], nodes = d - childTop + 1;
      if (length > bestLen || (length === bestLen && nodes < bestNodes)) {
        bestLen = length;
        bestNodes = nodes;
      }
      stack.push([child, node, d, childTop, prev, 0]);
    } else {
      last[nums[node]] = frame[4]; // restore the previous occurrence
      stack.pop();
    }
  }
  return [bestLen, bestNodes];
};

module.exports = { longestSpecialPath };
