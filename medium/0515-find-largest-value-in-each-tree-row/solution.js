const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {number[]}
 */
var largestValues = function (root) {
  const result = [];
  let level = root ? [root] : [];
  while (level.length) {
    // One whole row at a time: record its maximum, then build the next row.
    let best = -Infinity;
    const next = [];
    for (const node of level) {
      best = Math.max(best, node.val);
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    result.push(best);
    level = next;
  }
  return result;
};

module.exports = { largestValues };
