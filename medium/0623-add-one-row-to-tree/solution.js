const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @param {number} val
 * @param {number} depth
 * @return {TreeNode}
 */
var addOneRow = function (root, val, depth) {
  if (depth === 1) return new TreeNode(val, root, null); // the old tree hangs as the left child
  let level = [root]; // nodes at depth 1
  for (let d = 1; d < depth - 1; d++) {
    const next = [];
    for (const node of level) {
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    level = next;
  }
  for (const node of level) {
    node.left = new TreeNode(val, node.left, null);
    node.right = new TreeNode(val, null, node.right);
  }
  return root;
};

module.exports = { addOneRow };
