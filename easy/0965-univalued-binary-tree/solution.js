const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {boolean}
 */
var isUnivalTree = function (root) {
  // Every node must hold the root's value.
  const target = root.val;
  const stack = [root];
  while (stack.length) {
    const node = stack.pop();
    if (!node) continue;
    if (node.val !== target) return false;
    stack.push(node.left, node.right);
  }
  return true;
};

module.exports = { isUnivalTree };
