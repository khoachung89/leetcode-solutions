const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {number}
 */
var longestZigZag = function (root) {
  // Each entry: [node, a, b] where a = length of the zigzag that reached the node
  // by a left step, b = length of the one that reached it by a right step.
  let best = 0;
  const stack = [[root, 0, 0]];
  while (stack.length) {
    const [node, a, b] = stack.pop();
    if (!node) continue;
    best = Math.max(best, a, b);
    // Stepping left continues a path whose last step was right, and vice versa;
    // the other option starts a fresh path of length 1.
    if (node.left) stack.push([node.left, b + 1, 0]);
    if (node.right) stack.push([node.right, 0, a + 1]);
  }
  return best;
};

module.exports = { longestZigZag };
