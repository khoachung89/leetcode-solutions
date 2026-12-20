const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {number}
 */
var maxAncestorDiff = function (root) {
  let best = 0;
  // Each entry: a node and the smallest / largest value on the path from the root to it.
  const stack = root ? [[root, root.val, root.val]] : [];
  while (stack.length) {
    let [node, lo, hi] = stack.pop();
    lo = Math.min(lo, node.val);
    hi = Math.max(hi, node.val);
    best = Math.max(best, hi - lo);
    if (node.left) stack.push([node.left, lo, hi]);
    if (node.right) stack.push([node.right, lo, hi]);
  }
  return best;
};

module.exports = { maxAncestorDiff };
