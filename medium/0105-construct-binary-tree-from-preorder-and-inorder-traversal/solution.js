const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {number[]} preorder
 * @param {number[]} inorder
 * @return {TreeNode}
 */
var buildTree = function (preorder, inorder) {
  const pos = new Map(); // value -> index in inorder
  inorder.forEach((v, i) => pos.set(v, i));
  const dummy = new TreeNode(); // the real root becomes dummy.left
  // Each task: build the subtree whose preorder starts at p and inorder starts at q,
  // with `size` nodes, and hang it on `parent` (left or right side).
  const stack = [[0, 0, preorder.length, dummy, true]];
  while (stack.length) {
    const [p, q, size, parent, isLeft] = stack.pop();
    if (size === 0) continue;
    const node = new TreeNode(preorder[p]); // first in preorder = root of this range
    if (isLeft) parent.left = node;
    else parent.right = node;
    const k = pos.get(node.val) - q; // nodes left of the root in inorder = left subtree size
    stack.push([p + 1, q, k, node, true]);
    stack.push([p + 1 + k, q + k + 1, size - 1 - k, node, false]);
  }
  return dummy.left;
};

module.exports = { buildTree };
