const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @param {TreeNode} p
 * @param {TreeNode} q
 * @return {TreeNode}
 */
var lowestCommonAncestor = function (root, p, q) {
  let node = root;
  while (node) {
    if (p.val < node.val && q.val < node.val) node = node.left; // both targets are in the left subtree
    else if (p.val > node.val && q.val > node.val) node = node.right; // both targets are in the right subtree
    else return node; // the targets split here (or one of them is this node)
  }
  return null;
};

module.exports = { lowestCommonAncestor };
