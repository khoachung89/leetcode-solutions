const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {TreeNode}
 */
var balanceBST = function (root) {
  // 1. In-order traversal (iterative) gives the values in sorted order.
  const vals = [];
  const stack = [];
  let cur = root;
  while (stack.length || cur) {
    while (cur) {
      stack.push(cur);
      cur = cur.left;
    }
    cur = stack.pop();
    vals.push(cur.val);
    cur = cur.right;
  }
  // 2. Rebuild: the middle value becomes the root, each half a subtree (depth O(log n)).
  const build = (lo, hi) => {
    if (lo > hi) return null;
    const mid = (lo + hi) >> 1;
    return new TreeNode(vals[mid], build(lo, mid - 1), build(mid + 1, hi));
  };
  return build(0, vals.length - 1);
};

module.exports = { balanceBST };
