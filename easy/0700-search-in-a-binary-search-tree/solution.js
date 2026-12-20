const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @param {number} val
 * @return {TreeNode}
 */
var searchBST = function (root, val) {
  let node = root;
  // The BST order tells us which single side can hold val.
  while (node && node.val !== val) node = val < node.val ? node.left : node.right;
  return node; // the node itself, so its whole subtree comes with it
};

module.exports = { searchBST };
