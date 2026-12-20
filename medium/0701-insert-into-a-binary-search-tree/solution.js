const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @param {number} val
 * @return {TreeNode}
 */
var insertIntoBST = function (root, val) {
  const newNode = new TreeNode(val);
  if (!root) return newNode;
  let node = root;
  while (true) {
    if (val < node.val) {
      if (!node.left) {
        node.left = newNode; // empty spot found: hang the new leaf here
        return root;
      }
      node = node.left;
    } else {
      if (!node.right) {
        node.right = newNode;
        return root;
      }
      node = node.right;
    }
  }
};

module.exports = { insertIntoBST };
