const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {boolean}
 */
var isBalanced = function (root) {
  const height = new Map([[null, 0]]); // node -> height of its subtree
  // Post-order with an explicit stack: a node is finished only after both children.
  const stack = [[root, false]];
  while (stack.length) {
    const [node, childrenDone] = stack.pop();
    if (!node) continue;
    if (childrenDone) {
      const left = height.get(node.left);
      const right = height.get(node.right);
      if (Math.abs(left - right) > 1) return false; // stop at the first unbalanced node
      height.set(node, 1 + Math.max(left, right));
    } else {
      stack.push([node, true]);
      stack.push([node.left, false]);
      stack.push([node.right, false]);
    }
  }
  return true;
};

module.exports = { isBalanced };
