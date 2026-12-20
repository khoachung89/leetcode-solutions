const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @param {number} targetSum
 * @return {number[][]}
 */
var pathSum = function (root, targetSum) {
  const result = [];
  const path = [];
  const dfs = (node, need) => {
    if (!node) return;
    path.push(node.val); // choose
    need -= node.val;
    if (!node.left && !node.right) {
      if (need === 0) result.push([...path]); // snapshot, the path keeps changing
    } else {
      dfs(node.left, need);
      dfs(node.right, need);
    }
    path.pop(); // undo the choice before going back up
  };
  dfs(root, targetSum);
  return result;
};

module.exports = { pathSum };
