const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {number[]}
 */
var postorderTraversal = function (root) {
  const result = [];
  const stack = [];
  let node = root;
  let lastVisited = null;
  while (node || stack.length) {
    while (node) {
      // walk down the left spine, remembering the path
      stack.push(node);
      node = node.left;
    }
    const top = stack[stack.length - 1];
    if (top.right && top.right !== lastVisited) {
      node = top.right; // right subtree not done yet: go there first
    } else {
      result.push(top.val); // both subtrees done: visit the node
      lastVisited = stack.pop();
    }
  }
  return result;
};

module.exports = { postorderTraversal };
