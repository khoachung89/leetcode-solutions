const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {number} n
 * @return {TreeNode[]}
 */
var allPossibleFBT = function (n) {
  const memo = new Map([[1, [new TreeNode(0)]]]);
  const build = (k) => {
    if (k % 2 === 0) return []; // a full binary tree always has an odd number of nodes
    if (!memo.has(k)) {
      const trees = [];
      for (let left = 1; left < k - 1; left += 2) {
        // odd sizes for the left subtree
        for (const l of build(left)) {
          for (const r of build(k - 1 - left)) {
            // Subtrees are shared between results; they are never modified.
            trees.push(new TreeNode(0, l, r));
          }
        }
      }
      memo.set(k, trees);
    }
    return memo.get(k);
  };
  return build(n);
};

module.exports = { allPossibleFBT };
