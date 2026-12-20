const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @param {number[]} to_delete
 * @return {TreeNode[]}
 */
var delNodes = function (root, to_delete) {
  const doomed = new Set(to_delete);
  const forest = [];

  // Returns the node to hang under the parent: null when this node is deleted.
  const visit = (node, parentGone) => {
    if (!node) return null;
    const gone = doomed.has(node.val);
    if (parentGone && !gone) forest.push(node); // its parent vanished (or it is the root)
    node.left = visit(node.left, gone);
    node.right = visit(node.right, gone);
    return gone ? null : node;
  };

  visit(root, true);
  return forest;
};

module.exports = { delNodes };
