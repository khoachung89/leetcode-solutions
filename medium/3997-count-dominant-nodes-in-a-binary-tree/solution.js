const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {number}
 */
var countDominantNodes = function (root) {
  let count = 0;
  // Returns the largest value in the subtree (0 for an empty one; values are at least 1).
  const subtreeMax = (node) => {
    if (node === null) return 0;
    const below = Math.max(subtreeMax(node.left), subtreeMax(node.right));
    if (node.val >= below) count++;
    return Math.max(node.val, below);
  };
  // The tree is complete, so the recursion depth is only about log2(n).
  subtreeMax(root);
  return count;
};

module.exports = { countDominantNodes };
