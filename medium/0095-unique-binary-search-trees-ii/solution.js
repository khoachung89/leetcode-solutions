const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {number} n
 * @return {TreeNode[]}
 */
var generateTrees = function (n) {
  if (n === 0) return [];
  const memo = new Map();
  // All BSTs holding exactly the values lo..hi (one empty tree if lo > hi).
  const build = (lo, hi) => {
    if (lo > hi) return [null];
    const key = lo * (n + 2) + hi;
    if (memo.has(key)) return memo.get(key);
    const trees = [];
    for (let root = lo; root <= hi; root++) {
      for (const left of build(lo, root - 1)) {
        for (const right of build(root + 1, hi)) {
          // Subtrees are shared between results; they are never modified.
          trees.push(new TreeNode(root, left, right));
        }
      }
    }
    memo.set(key, trees);
    return trees;
  };
  return build(1, n);
};

module.exports = { generateTrees };
