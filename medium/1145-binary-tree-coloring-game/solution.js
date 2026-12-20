const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @param {number} n
 * @param {number} x
 * @return {boolean}
 */
var btreeGameWinningMove = function (root, n, x) {
  // Sizes of the left and right subtrees of the node holding x.
  let left = 0;
  let right = 0;
  const count = (node) => {
    if (!node) return 0;
    const l = count(node.left);
    const r = count(node.right);
    if (node.val === x) {
      left = l;
      right = r;
    }
    return l + r + 1;
  };
  count(root);
  const parentSide = n - left - right - 1;
  // Blue takes the neighbour of x that opens the largest region;
  // blue wins if that region holds more than half of all nodes.
  return Math.max(left, right, parentSide) * 2 > n;
};

module.exports = { btreeGameWinningMove };
