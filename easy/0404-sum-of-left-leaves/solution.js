const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {number}
 */
var sumOfLeftLeaves = function (root) {
  let total = 0;
  const stack = root ? [[root, false]] : [];
  while (stack.length) {
    const [node, isLeft] = stack.pop();
    if (!node.left && !node.right) {
      if (isLeft) total += node.val;
      continue;
    }
    if (node.left) stack.push([node.left, true]);
    if (node.right) stack.push([node.right, false]);
  }
  return total;
};

module.exports = { sumOfLeftLeaves };
