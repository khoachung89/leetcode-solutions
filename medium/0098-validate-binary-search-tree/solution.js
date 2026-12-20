const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {boolean}
 */
var isValidBST = function (root) {
  // Each entry: a node and the open interval (lo, hi) its value must lie in.
  const stack = [[root, -Infinity, Infinity]];
  while (stack.length) {
    const [node, lo, hi] = stack.pop();
    if (!node) continue;
    if (node.val <= lo || node.val >= hi) return false;
    stack.push([node.left, lo, node.val]); // left side: smaller than node
    stack.push([node.right, node.val, hi]); // right side: larger than node
  }
  return true;
};

module.exports = { isValidBST };
