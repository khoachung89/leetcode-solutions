const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @param {number} k
 * @return {number}
 */
var kthLargestLevelSum = function (root, k) {
  // Breadth-first search: one sum per level.
  const sums = [];
  let level = [root];
  while (level.length) {
    let s = 0;
    const next = [];
    for (const node of level) {
      s += node.val;
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    sums.push(s);
    level = next;
  }
  if (sums.length < k) return -1;
  sums.sort((a, b) => b - a);
  return sums[k - 1];
};

module.exports = { kthLargestLevelSum };
