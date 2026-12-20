const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @param {number} start
 * @return {number}
 */
var amountOfTime = function (root, start) {
  // Record each node's parent so the tree can be walked like an undirected graph.
  const parent = new Map([[root, null]]);
  let startNode = null;
  const stack = [root];
  while (stack.length) {
    const node = stack.pop();
    if (node.val === start) startNode = node;
    for (const child of [node.left, node.right]) {
      if (child) {
        parent.set(child, node);
        stack.push(child);
      }
    }
  }
  // BFS from the start node; each level is one minute.
  const seen = new Set([startNode]);
  let queue = [startNode];
  let minutes = -1;
  while (queue.length) {
    minutes++;
    const next = [];
    for (const node of queue) {
      for (const nxt of [node.left, node.right, parent.get(node)]) {
        if (nxt && !seen.has(nxt)) {
          seen.add(nxt);
          next.push(nxt);
        }
      }
    }
    queue = next;
  }
  return minutes;
};

module.exports = { amountOfTime };
