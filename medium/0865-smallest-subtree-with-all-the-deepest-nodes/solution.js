const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {TreeNode}
 */
var subtreeWithAllDeepest = function (root) {
  // For each subtree return [height, smallest subtree holding all of its deepest nodes].
  const dfs = (node) => {
    if (!node) return [0, null];
    const [lh, lsub] = dfs(node.left);
    const [rh, rsub] = dfs(node.right);
    if (lh > rh) return [lh + 1, lsub]; // every deepest node is on the left
    if (rh > lh) return [rh + 1, rsub];
    return [lh + 1, node]; // deepest nodes on both sides: this node joins them
  };
  return dfs(root)[1];
};

module.exports = { subtreeWithAllDeepest };
