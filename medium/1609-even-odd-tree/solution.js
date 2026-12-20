const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {boolean}
 */
var isEvenOddTree = function (root) {
  let level = root ? [root] : [];
  let depth = 0;
  while (level.length) {
    const even = depth % 2 === 0;
    let prev = null;
    const next = [];
    for (const node of level) {
      const v = node.val;
      // Even depth: odd values, strictly increasing. Odd depth: even values, strictly decreasing.
      if (even) {
        if (v % 2 === 0 || (prev !== null && v <= prev)) return false;
      } else {
        if (v % 2 === 1 || (prev !== null && v >= prev)) return false;
      }
      prev = v;
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    level = next;
    depth++;
  }
  return true;
};

module.exports = { isEvenOddTree };
