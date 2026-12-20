const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root1
 * @param {TreeNode} root2
 * @return {boolean}
 */
var flipEquiv = function (root1, root2) {
  // Iterative: each stack entry is a pair of subtrees that must be flip equivalent.
  const stack = [[root1, root2]];
  while (stack.length) {
    const [a, b] = stack.pop();
    if (!a && !b) continue;
    if (!a || !b || a.val !== b.val) return false;
    // Values are unique, so the left child of a decides which child of b it pairs with.
    const aLeft = a.left ? a.left.val : null;
    const bLeft = b.left ? b.left.val : null;
    if (aLeft === bLeft) {
      stack.push([a.left, b.left], [a.right, b.right]);
    } else {
      stack.push([a.left, b.right], [a.right, b.left]);
    }
  }
  return true;
};

module.exports = { flipEquiv };
