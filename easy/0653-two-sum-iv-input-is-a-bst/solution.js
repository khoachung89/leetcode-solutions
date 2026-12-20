const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @param {number} k
 * @return {boolean}
 */
var findTarget = function (root, k) {
  // Walk the tree once; for each value check whether its partner k - val was seen.
  const seen = new Set();
  const stack = root ? [root] : [];
  while (stack.length) {
    const node = stack.pop();
    if (seen.has(k - node.val)) return true;
    seen.add(node.val);
    if (node.left) stack.push(node.left);
    if (node.right) stack.push(node.right);
  }
  return false;
};

module.exports = { findTarget };
