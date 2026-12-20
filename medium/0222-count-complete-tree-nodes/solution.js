const { TreeNode } = require("../../tools/js/structures");

/**
 * @param {TreeNode} root
 * @return {number}
 */
var countNodes = function (root) {
  const leftHeight = (node) => {
    let h = 0;
    while (node) {
      h++;
      node = node.left;
    }
    return h;
  };

  let count = 0;
  let node = root;
  while (node) {
    const lh = leftHeight(node.left);
    const rh = leftHeight(node.right);
    if (lh === rh) {
      // Left subtree is perfect with lh levels: 2^lh - 1 nodes, plus this node.
      count += 2 ** lh;
      node = node.right;
    } else {
      // Right subtree is perfect with rh levels: 2^rh - 1 nodes, plus this node.
      count += 2 ** rh;
      node = node.left;
    }
  }
  return count;
};

module.exports = { countNodes };
