/**
 * @param {TreeNode} root
 * @param {number} targetSum
 * @return {number}
 */
var pathSum = function (root, targetSum) {
  const seen = new Map([[0, 1]]); // prefix sum on the current root-to-node path -> count
  let result = 0;
  const dfs = (node, above) => {
    if (!node) return;
    const total = above + node.val;
    // paths ending here = earlier prefixes equal to total - targetSum
    result += seen.get(total - targetSum) || 0;
    seen.set(total, (seen.get(total) || 0) + 1);
    dfs(node.left, total);
    dfs(node.right, total);
    seen.set(total, seen.get(total) - 1); // leave this path
  };
  dfs(root, 0);
  return result;
};

module.exports = { pathSum };
