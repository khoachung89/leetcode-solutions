const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {TreeNode}
 */
var reverseOddLevels = function (root) {
  // Walk mirror-image pairs of nodes; on an odd level the two values trade places.
  const stack = root ? [[root.left, root.right, 1]] : [];
  while (stack.length) {
    const [a, b, level] = stack.pop();
    if (!a) continue; // perfect tree: b is null too
    if (level % 2 === 1) [a.val, b.val] = [b.val, a.val];
    stack.push([a.left, b.right, level + 1]);
    stack.push([a.right, b.left, level + 1]);
  }
  return root;
};

module.exports = { reverseOddLevels };
