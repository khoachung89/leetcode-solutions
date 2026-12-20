const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {number[]}
 */
var averageOfLevels = function (root) {
  const res = [];
  let level = root ? [root] : [];
  while (level.length) {
    let sum = 0;
    const next = [];
    for (const node of level) {
      sum += node.val;
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    res.push(sum / level.length);
    level = next; // move down one level
  }
  return res;
};

module.exports = { averageOfLevels };
