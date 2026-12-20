const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {number[][]}
 */
var levelOrder = function (root) {
  const result = [];
  let level = root ? [root] : [];
  while (level.length) {
    const next = [];
    const values = [];
    for (const node of level) {
      values.push(node.val);
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    result.push(values);
    level = next; // the children form the next level
  }
  return result;
};

module.exports = { levelOrder };
