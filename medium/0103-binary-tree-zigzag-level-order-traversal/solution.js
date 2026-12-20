const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {number[][]}
 */
var zigzagLevelOrder = function (root) {
  const result = [];
  let level = root ? [root] : [];
  let leftToRight = true;
  while (level.length) {
    const values = level.map((node) => node.val); // always collected left to right
    if (!leftToRight) values.reverse(); // only the output is flipped, never the traversal
    result.push(values);
    leftToRight = !leftToRight;
    const next = [];
    for (const node of level) {
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    level = next;
  }
  return result;
};

module.exports = { zigzagLevelOrder };
