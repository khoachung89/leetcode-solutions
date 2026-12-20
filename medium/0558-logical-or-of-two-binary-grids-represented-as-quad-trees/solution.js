/**
 * LeetCode calls this class Node; here it is QuadNode (tools/js/structures.js):
 * function QuadNode(val, isLeaf, topLeft, topRight, bottomLeft, bottomRight) { ... }
 */
const { QuadNode } = require("../../tools/js/structures");

/**
 * @param {QuadNode} quadTree1
 * @param {QuadNode} quadTree2
 * @return {QuadNode}
 */
var intersect = function (quadTree1, quadTree2) {
  const a = quadTree1;
  const b = quadTree2;
  // A leaf of ones makes its whole square one; a leaf of zeros leaves the other tree as it is.
  if (a.isLeaf) return a.val ? new QuadNode(true, true) : b;
  if (b.isLeaf) return b.val ? new QuadNode(true, true) : a;
  const tl = intersect(a.topLeft, b.topLeft);
  const tr = intersect(a.topRight, b.topRight);
  const bl = intersect(a.bottomLeft, b.bottomLeft);
  const br = intersect(a.bottomRight, b.bottomRight);
  // Four leaves with the same value describe a uniform square: merge them into one leaf.
  if (tl.isLeaf && tr.isLeaf && bl.isLeaf && br.isLeaf && tl.val === tr.val && tr.val === bl.val && bl.val === br.val)
    return new QuadNode(tl.val, true);
  return new QuadNode(false, false, tl, tr, bl, br); // an internal node's val may be anything
};

module.exports = { intersect };
