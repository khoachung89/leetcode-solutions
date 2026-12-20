const { TreeNode } = require("../../tools/js/structures");

// Leaf values from left to right (iterative DFS, right child pushed first).
function leaves(root) {
  const out = [];
  const stack = root ? [root] : [];
  while (stack.length) {
    const node = stack.pop();
    if (!node.left && !node.right) out.push(node.val);
    if (node.right) stack.push(node.right);
    if (node.left) stack.push(node.left);
  }
  return out;
}

/**
 * @param {TreeNode} root1
 * @param {TreeNode} root2
 * @return {boolean}
 */
var leafSimilar = function (root1, root2) {
  const a = leaves(root1);
  const b = leaves(root2);
  return a.length === b.length && a.every((v, i) => v === b[i]);
};

module.exports = { leafSimilar };
