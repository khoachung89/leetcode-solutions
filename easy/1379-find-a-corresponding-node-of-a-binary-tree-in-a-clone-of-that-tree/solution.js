const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} original
 * @param {TreeNode} cloned
 * @param {TreeNode} target
 * @return {TreeNode}
 */
var getTargetCopy = function (original, cloned, target) {
  // Walk both trees in lockstep; when the original side is target itself (by identity),
  // the cloned side is the answer. Identity, not value, so repeated values are safe.
  const stack = [[original, cloned]];
  while (stack.length) {
    const [a, b] = stack.pop();
    if (!a) continue;
    if (a === target) return b;
    stack.push([a.right, b.right]);
    stack.push([a.left, b.left]);
  }
  return null;
};

module.exports = { getTargetCopy };
