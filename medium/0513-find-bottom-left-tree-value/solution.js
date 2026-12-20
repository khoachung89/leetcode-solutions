const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {number}
 */
var findBottomLeftValue = function (root) {
  // BFS that enqueues the right child before the left one: within every level
  // nodes come out right to left, so the very last node dequeued is the
  // leftmost node of the deepest level.
  const queue = [root];
  let node = root;
  for (let head = 0; head < queue.length; head++) {
    node = queue[head];
    if (node.right) queue.push(node.right);
    if (node.left) queue.push(node.left);
  }
  return node.val;
};

module.exports = { findBottomLeftValue };
