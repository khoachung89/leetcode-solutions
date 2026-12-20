const { TreeNode } = require("../../tools/js/structures");

class CBTInserter {
  /**
   * @param {TreeNode} root
   */
  constructor(root) {
    // All nodes in level order. In a complete tree the node at index i has its parent at
    // index (i - 1) >> 1, exactly like a binary heap stored in an array.
    this.nodes = [];
    const queue = root ? [root] : [];
    for (let k = 0; k < queue.length; k++) {
      const node = queue[k];
      this.nodes.push(node);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
  }

  /**
   * @param {number} val
   * @return {number}
   */
  insert(val) {
    const node = new TreeNode(val);
    const i = this.nodes.length;
    const parent = this.nodes[(i - 1) >> 1];
    if (i % 2 === 1) parent.left = node;
    else parent.right = node;
    this.nodes.push(node);
    return parent.val;
  }

  /** @return {TreeNode} */
  get_root() {
    return this.nodes[0];
  }
}

module.exports = { CBTInserter };
