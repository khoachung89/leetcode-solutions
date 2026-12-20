const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {number[]}
 */
var rightSideView = function (root) {
  const result = [];
  let level = root ? [root] : [];
  while (level.length > 0) {
    result.push(level[level.length - 1].val); // last node of the level is the one seen from the right
    const next = [];
    for (const node of level) {
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    level = next;
  }
  return result;
};

module.exports = { rightSideView };
