const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {string}
 */
var tree2str = function (root) {
  const out = [];
  const build = (node) => {
    out.push(String(node.val));
    if (!node.left && !node.right) return;
    // The left pair is kept even when empty, so a lone right child stays on the right.
    out.push("(");
    if (node.left) build(node.left);
    out.push(")");
    if (node.right) {
      out.push("(");
      build(node.right);
      out.push(")");
    }
  };
  if (root) build(root);
  return out.join("");
};

module.exports = { tree2str };
