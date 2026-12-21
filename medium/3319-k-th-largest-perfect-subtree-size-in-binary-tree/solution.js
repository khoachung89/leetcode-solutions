const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @param {number} k
 * @return {number}
 */
var kthLargestPerfectSubtree = function (root, k) {
  const sizes = [];
  const height = new Map(); // node -> perfect height, or -1 if not perfect
  const h = (node) => (node ? height.get(node) : 0);
  // Iterative post-order: children are finished before their parent.
  const stack = [[root, false]];
  while (stack.length) {
    const [node, done] = stack.pop();
    if (!node) continue;
    if (!done) {
      stack.push([node, true], [node.left, false], [node.right, false]);
      continue;
    }
    const hl = h(node.left), hr = h(node.right);
    if (hl >= 0 && hl === hr) {
      height.set(node, hl + 1);
      sizes.push(2 ** (hl + 1) - 1);
    } else {
      height.set(node, -1);
    }
  }
  sizes.sort((a, b) => b - a);
  return k <= sizes.length ? sizes[k - 1] : -1;
};

module.exports = { kthLargestPerfectSubtree };
