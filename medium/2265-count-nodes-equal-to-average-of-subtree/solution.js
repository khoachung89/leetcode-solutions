const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {number}
 */
var averageOfSubtree = function (root) {
  let count = 0;
  // Returns [sum of values, number of nodes] of the subtree.
  const dfs = (node) => {
    if (!node) return [0, 0];
    const [ls, lc] = dfs(node.left);
    const [rs, rc] = dfs(node.right);
    const s = ls + rs + node.val;
    const c = lc + rc + 1;
    if (Math.floor(s / c) === node.val) count++;
    return [s, c];
  };
  dfs(root);
  return count;
};

module.exports = { averageOfSubtree };
