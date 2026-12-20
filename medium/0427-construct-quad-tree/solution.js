/**
 * LeetCode calls this class Node; here it is QuadNode (tools/js/structures.js):
 * function QuadNode(val, isLeaf, topLeft, topRight, bottomLeft, bottomRight) { ... }
 */
const { QuadNode } = require("../../tools/js/structures");

/**
 * @param {number[][]} grid
 * @return {QuadNode}
 */
var construct = function (grid) {
  const build = (row, col, size) => {
    if (size === 1) return new QuadNode(grid[row][col] === 1, true);
    const half = size / 2;
    const tl = build(row, col, half);
    const tr = build(row, col + half, half);
    const bl = build(row + half, col, half);
    const br = build(row + half, col + half, half);
    // Four leaves holding the same value describe a uniform square: merge them into one leaf.
    if (tl.isLeaf && tr.isLeaf && bl.isLeaf && br.isLeaf && tl.val === tr.val && tr.val === bl.val && bl.val === br.val)
      return new QuadNode(tl.val, true);
    return new QuadNode(true, false, tl, tr, bl, br); // an internal node's val may be anything
  };
  return build(0, 0, grid.length);
};

module.exports = { construct };
