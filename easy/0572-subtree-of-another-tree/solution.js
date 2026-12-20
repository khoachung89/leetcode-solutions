const { TreeNode } = require("../../tools/js/structures");

// Compare two trees node by node with an explicit stack of pairs.
function same(a, b) {
  const stack = [[a, b]];
  while (stack.length) {
    const [x, y] = stack.pop();
    if (!x && !y) continue;
    if (!x || !y || x.val !== y.val) return false;
    stack.push([x.left, y.left]);
    stack.push([x.right, y.right]);
  }
  return true;
}

/**
 * @param {TreeNode} root
 * @param {TreeNode} subRoot
 * @return {boolean}
 */
var isSubtree = function (root, subRoot) {
  // Try every node of root as the top of a copy of subRoot.
  const stack = [root];
  while (stack.length) {
    const node = stack.pop();
    if (!node) continue;
    if (node.val === subRoot.val && same(node, subRoot)) return true;
    stack.push(node.left);
    stack.push(node.right);
  }
  return false;
};

module.exports = { isSubtree };
