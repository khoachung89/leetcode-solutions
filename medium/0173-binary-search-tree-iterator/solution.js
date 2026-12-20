const { TreeNode } = require("../../tools/js/structures");

class BSTIterator {
  /**
   * @param {TreeNode} root
   */
  constructor(root) {
    // The stack holds the path of nodes whose left side is done but which are not returned yet.
    this.stack = [];
    this.pushLeft(root);
  }

  pushLeft(node) {
    while (node) {
      this.stack.push(node);
      node = node.left;
    }
  }

  /** @return {number} */
  next() {
    const node = this.stack.pop(); // the smallest value not returned yet
    this.pushLeft(node.right); // its successors come from the right subtree first
    return node.val;
  }

  /** @return {boolean} */
  hasNext() {
    return this.stack.length > 0;
  }
}

module.exports = { BSTIterator };
