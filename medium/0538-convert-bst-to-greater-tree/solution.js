const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {TreeNode}
 */
var convertBST = function (root) {
  // Reverse in-order (right, node, left) visits values from largest to smallest.
  let running = 0;
  const stack = [];
  let node = root;
  while (stack.length || node) {
    while (node) {
      stack.push(node);
      node = node.right;
    }
    node = stack.pop();
    running += node.val; // sum of every value >= this one
    node.val = running;
    node = node.left;
  }
  return root;
};

module.exports = { convertBST };
