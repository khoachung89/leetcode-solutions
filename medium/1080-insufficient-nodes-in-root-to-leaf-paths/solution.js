const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @param {number} limit
 * @return {TreeNode}
 */
var sufficientSubset = function (root, limit) {
  // True when some root-to-leaf path through node reaches the limit.
  const keep = (node, above) => {
    const total = above + node.val;
    if (!node.left && !node.right) return total >= limit;
    const leftOk = node.left !== null && keep(node.left, total);
    const rightOk = node.right !== null && keep(node.right, total);
    if (!leftOk) node.left = null;
    if (!rightOk) node.right = null;
    return leftOk || rightOk; // a node whose children are all cut is cut too
  };
  return root && keep(root, 0) ? root : null;
};

module.exports = { sufficientSubset };
