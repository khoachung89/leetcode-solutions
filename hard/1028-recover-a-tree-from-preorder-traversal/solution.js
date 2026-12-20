const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {string} traversal
 * @return {TreeNode}
 */
var recoverFromPreorder = function (traversal) {
  // stack[d] is the most recent node at depth d on the current root-to-node path.
  const stack = [];
  const n = traversal.length;
  let i = 0;
  while (i < n) {
    let depth = 0;
    while (i < n && traversal[i] === "-") {
      depth++;
      i++;
    }
    let val = 0;
    while (i < n && traversal[i] !== "-") {
      val = val * 10 + (traversal.charCodeAt(i) - 48);
      i++;
    }
    const node = new TreeNode(val);
    // Drop nodes deeper than the parent of this node.
    while (stack.length > depth) stack.pop();
    if (stack.length) {
      const parent = stack[stack.length - 1];
      if (parent.left === null) parent.left = node;
      else parent.right = node;
    }
    stack.push(node);
  }
  return stack.length ? stack[0] : null;
};

module.exports = { recoverFromPreorder };
