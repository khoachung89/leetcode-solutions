const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {number[]} preorder
 * @return {TreeNode}
 */
var bstFromPreorder = function (preorder) {
  if (preorder.length === 0) return null;
  const root = new TreeNode(preorder[0]);
  // Stack: nodes that may still receive a right child, values decreasing upward.
  const stack = [root];
  for (let i = 1; i < preorder.length; i++) {
    const v = preorder[i];
    const node = new TreeNode(v);
    let parent = stack[stack.length - 1];
    // Pop every node smaller than v: the last one popped is v's parent (v goes right).
    while (stack.length && stack[stack.length - 1].val < v) parent = stack.pop();
    if (parent.val < v) parent.right = node;
    else parent.left = node;
    stack.push(node);
  }
  return root;
};

module.exports = { bstFromPreorder };
