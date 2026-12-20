const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {number}
 */
var longestUnivaluePath = function (root) {
  let best = 0;
  // Longest downward same-value path (in edges) that starts at node.
  const arm = (node) => {
    if (!node) return 0;
    let left = arm(node.left);
    let right = arm(node.right);
    // Keep a child's arm only if the child has the same value.
    left = node.left && node.left.val === node.val ? left + 1 : 0;
    right = node.right && node.right.val === node.val ? right + 1 : 0;
    best = Math.max(best, left + right); // path that bends at node
    return Math.max(left, right); // a parent can extend only one side
  };
  arm(root);
  return best;
};

module.exports = { longestUnivaluePath };
