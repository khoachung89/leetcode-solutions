/**
 * @param {TreeNode} root
 * @return {void} Do not return anything, modify root in-place instead.
 */
var flatten = function (root) {
  let node = root;
  while (node) {
    if (node.left) {
      // The rightmost node of the left subtree comes just before node.right in preorder.
      let tail = node.left;
      while (tail.right) tail = tail.right;
      tail.right = node.right;
      node.right = node.left;
      node.left = null;
    }
    node = node.right;
  }
};

module.exports = { flatten };
