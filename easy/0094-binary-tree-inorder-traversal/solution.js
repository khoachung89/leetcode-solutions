const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {number[]}
 */
var inorderTraversal = function (root) {
  const result = [];
  const stack = [];
  let node = root;
  while (node || stack.length) {
    while (node) {
      // go as far left as possible, remembering the path
      stack.push(node);
      node = node.left;
    }
    node = stack.pop();
    result.push(node.val); // left subtree done: visit the node
    node = node.right; // then its right subtree
  }
  return result;
};

module.exports = { inorderTraversal };
