const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {number}
 */
var getMinimumDifference = function (root) {
  // In-order traversal of a BST visits values in sorted order,
  // so the closest pair is always two consecutive visited values.
  let best = Infinity;
  let prev = null;
  const stack = [];
  let node = root;
  while (stack.length || node) {
    while (node) {
      stack.push(node);
      node = node.left;
    }
    node = stack.pop();
    if (prev !== null) best = Math.min(best, node.val - prev);
    prev = node.val;
    node = node.right;
  }
  return best;
};

module.exports = { getMinimumDifference };
