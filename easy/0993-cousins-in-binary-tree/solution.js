const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @param {number} x
 * @param {number} y
 * @return {boolean}
 */
var isCousins = function (root, x, y) {
  // BFS one level at a time, remembering the parent of each node in the level.
  let level = root ? [[root, null]] : [];
  while (level.length) {
    const parents = new Map();
    const next = [];
    for (const [node, parent] of level) {
      if (node.val === x || node.val === y) parents.set(node.val, parent);
      for (const child of [node.left, node.right]) {
        if (child) next.push([child, node]);
      }
    }
    if (parents.size === 2) return parents.get(x) !== parents.get(y); // same depth
    if (parents.size === 1) return false; // only one of them on this level
    level = next;
  }
  return false;
};

module.exports = { isCousins };
