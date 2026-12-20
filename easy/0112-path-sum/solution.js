const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @param {number} targetSum
 * @return {boolean}
 */
var hasPathSum = function (root, targetSum) {
  // Each entry: a node and the amount still needed when we arrive at it.
  const stack = root ? [[root, targetSum]] : [];
  while (stack.length) {
    const [node, before] = stack.pop();
    const need = before - node.val;
    if (!node.left && !node.right && need === 0) return true;
    if (node.right) stack.push([node.right, need]);
    if (node.left) stack.push([node.left, need]);
  }
  return false;
};

module.exports = { hasPathSum };
