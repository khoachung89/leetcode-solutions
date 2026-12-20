const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @param {TreeNode} target
 * @param {number} k
 * @return {number[]}
 */
var distanceK = function (root, target, k) {
  // Record every node's parent so the tree can be walked in all three directions.
  const parent = new Map([[root, null]]);
  const stack = [root];
  while (stack.length > 0) {
    const node = stack.pop();
    for (const child of [node.left, node.right]) {
      if (child) {
        parent.set(child, node);
        stack.push(child);
      }
    }
  }
  // Breadth-first search from the target, one ring of distance per round.
  const seen = new Set([target]);
  let frontier = [target];
  for (let d = 0; d < k && frontier.length > 0; d++) {
    const next = [];
    for (const node of frontier) {
      for (const nb of [node.left, node.right, parent.get(node)]) {
        if (nb && !seen.has(nb)) {
          seen.add(nb);
          next.push(nb);
        }
      }
    }
    frontier = next;
  }
  return frontier.map((node) => node.val);
};

module.exports = { distanceK };
