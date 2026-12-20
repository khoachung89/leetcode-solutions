/**
 * @param {number[]} parents
 * @return {number}
 */
function countHighestScoreNodes(parents) {
  const n = parents.length;
  const children = Array.from({ length: n }, () => []);
  for (let node = 1; node < n; node++) children[parents[node]].push(node);

  // BFS order from the root; reversed, every child comes before its parent
  const order = [0];
  for (let i = 0; i < order.length; i++) {
    for (const child of children[order[i]]) order.push(child);
  }
  const size = new Array(n).fill(1);
  for (let i = n - 1; i > 0; i--) size[parents[order[i]]] += size[order[i]];

  // scores reach about (n / 3)^3 < 2^53, so plain numbers stay exact
  let best = -1;
  let count = 0;
  for (let node = 0; node < n; node++) {
    // removing the node leaves each child subtree and the rest of the tree
    let score = 1;
    for (const child of children[node]) score *= size[child];
    if (n - size[node] > 0) score *= n - size[node];
    if (score > best) {
      best = score;
      count = 1;
    } else if (score === best) {
      count++;
    }
  }
  return count;
}

module.exports = { countHighestScoreNodes };
