const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {number[]} preorder
 * @param {number[]} postorder
 * @return {TreeNode}
 */
var constructFromPrePost = function (preorder, postorder) {
  const pos = new Map();
  postorder.forEach((v, i) => pos.set(v, i));
  const build = (preLo, postLo, size) => {
    if (size === 0) return null;
    const root = new TreeNode(preorder[preLo]);
    if (size === 1) return root;
    // preorder[preLo + 1] roots the left subtree; it is that subtree's last node in postorder.
    const leftSize = pos.get(preorder[preLo + 1]) - postLo + 1;
    root.left = build(preLo + 1, postLo, leftSize);
    root.right = build(preLo + 1 + leftSize, postLo + leftSize, size - 1 - leftSize);
    return root;
  };
  return build(0, 0, preorder.length);
};

module.exports = { constructFromPrePost };
