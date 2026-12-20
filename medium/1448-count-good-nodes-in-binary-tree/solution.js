const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {number}
 */
var goodNodes = function (root) {
  // Each entry: a node and the largest value on the path from the root down to its parent.
  let count = 0;
  const stack = root ? [[root, -Infinity]] : [];
  while (stack.length) {
    let [node, best] = stack.pop();
    if (node.val >= best) {
      count++;
      best = node.val;
    }
    if (node.left) stack.push([node.left, best]);
    if (node.right) stack.push([node.right, best]);
  }
  return count;
};

module.exports = { goodNodes };
