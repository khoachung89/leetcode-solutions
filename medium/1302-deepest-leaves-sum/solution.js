const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {number}
 */
var deepestLeavesSum = function (root) {
  // Level-order traversal; the sum of the last level visited is the answer.
  let level = root ? [root] : [];
  let total = 0;
  while (level.length) {
    total = 0;
    const next = [];
    for (const node of level) {
      total += node.val;
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    level = next;
  }
  return total;
};

module.exports = { deepestLeavesSum };
