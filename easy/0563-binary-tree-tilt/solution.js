const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {number}
 */
var findTilt = function (root) {
  let total = 0;
  // Post-order: both child sums are known before the node's tilt is added.
  const subtreeSum = (node) => {
    if (!node) return 0;
    const left = subtreeSum(node.left);
    const right = subtreeSum(node.right);
    total += Math.abs(left - right);
    return left + right + node.val;
  };
  subtreeSum(root);
  return total;
};

module.exports = { findTilt };
