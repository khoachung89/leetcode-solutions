const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {number}
 */
var maxLevelSum = function (root) {
  let bestSum = -Infinity, bestLevel = 0, level = 0;
  let queue = [root];
  while (queue.length) {
    level++;
    let s = 0;
    const next = [];
    for (const node of queue) {
      s += node.val;
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    if (s > bestSum) { // strict: keep the smallest level on ties
      bestSum = s;
      bestLevel = level;
    }
    queue = next;
  }
  return bestLevel;
};

module.exports = { maxLevelSum };
