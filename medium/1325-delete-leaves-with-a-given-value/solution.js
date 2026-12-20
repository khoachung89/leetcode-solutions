const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @param {number} target
 * @return {TreeNode}
 */
var removeLeafNodes = function (root, target) {
  // A node (already pruned below) that is now a leaf holding target.
  const doomed = (node) => node !== null && node.left === null && node.right === null && node.val === target;

  // Reverse of a root-right-left preorder lists every child before its parent,
  // so each node is handled after its subtrees are already pruned.
  const order = [];
  const stack = root ? [root] : [];
  while (stack.length) {
    const node = stack.pop();
    order.push(node);
    if (node.left) stack.push(node.left);
    if (node.right) stack.push(node.right);
  }
  for (let i = order.length - 1; i >= 0; i--) {
    const node = order[i];
    if (doomed(node.left)) node.left = null;
    if (doomed(node.right)) node.right = null;
  }
  return doomed(root) ? null : root;
};

module.exports = { removeLeafNodes };
