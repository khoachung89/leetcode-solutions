const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {number}
 */
var maxPathSum = function (root) {
  // Collect nodes so that every child comes before its parent (reversed pre-order).
  const order = [];
  const stack = [root];
  while (stack.length) {
    const node = stack.pop();
    order.push(node);
    if (node.left) stack.push(node.left);
    if (node.right) stack.push(node.right);
  }

  const gain = new Map(); // node -> best sum of a downward path starting at that node
  let best = root.val;
  for (let i = order.length - 1; i >= 0; i--) {
    const node = order[i];
    const left = Math.max(gain.get(node.left) ?? 0, 0); // drop a branch that only hurts
    const right = Math.max(gain.get(node.right) ?? 0, 0);
    best = Math.max(best, node.val + left + right); // path that bends at this node
    gain.set(node, node.val + Math.max(left, right)); // parent may extend only one side
  }
  return best;
};

module.exports = { maxPathSum };
