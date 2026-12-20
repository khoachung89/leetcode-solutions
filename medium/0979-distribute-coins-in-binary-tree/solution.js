const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {number}
 */
var distributeCoins = function (root) {
  let moves = 0;
  // Coins the subtree has beyond one per node (negative: coins it still needs).
  const excess = (node) => {
    if (!node) return 0;
    const left = excess(node.left);
    const right = excess(node.right);
    moves += Math.abs(left) + Math.abs(right); // each surplus/deficit coin crosses that edge once
    return node.val - 1 + left + right;
  };
  excess(root);
  return moves;
};

module.exports = { distributeCoins };
