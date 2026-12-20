const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {boolean}
 */
var checkTree = function (root) {
  // The tree always has exactly a root and its two children.
  return root.val === root.left.val + root.right.val;
};

module.exports = { checkTree };
