const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {boolean}
 */
var isSymmetric = function (root) {
  if (!root) return true;
  // Pairs of nodes that must mirror each other: outer with outer, inner with inner.
  const stack = [[root.left, root.right]];
  while (stack.length) {
    const [a, b] = stack.pop();
    if (!a && !b) continue;
    if (!a || !b || a.val !== b.val) return false;
    stack.push([a.left, b.right]); // outer pair
    stack.push([a.right, b.left]); // inner pair
  }
  return true;
};

module.exports = { isSymmetric };
