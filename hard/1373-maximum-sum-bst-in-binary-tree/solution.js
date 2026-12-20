const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {number}
 */
var maxSumBST = function (root) {
  // info.get(node) = [isBst, min, max, sum] of the subtree rooted at node.
  // An empty subtree is a BST with min = +Infinity and max = -Infinity, so any parent fits.
  const EMPTY = [true, Infinity, -Infinity, 0];
  const info = new Map();
  const get = (node) => (node ? info.get(node) : EMPTY);
  let best = 0; // the empty tree counts, so the answer is never negative
  const stack = [[root, false]];
  while (stack.length) {
    const [node, childrenDone] = stack.pop();
    if (!node) continue;
    if (!childrenDone) {
      // Post-order without recursion: revisit the node after both children.
      stack.push([node, true], [node.right, false], [node.left, false]);
      continue;
    }
    const [lb, lmin, lmax, lsum] = get(node.left);
    const [rb, rmin, rmax, rsum] = get(node.right);
    if (lb && rb && lmax < node.val && node.val < rmin) {
      const s = lsum + node.val + rsum;
      best = Math.max(best, s);
      info.set(node, [true, Math.min(lmin, node.val), Math.max(rmax, node.val), s]);
    } else {
      info.set(node, [false, 0, 0, 0]);
    }
  }
  return best;
};

module.exports = { maxSumBST };
