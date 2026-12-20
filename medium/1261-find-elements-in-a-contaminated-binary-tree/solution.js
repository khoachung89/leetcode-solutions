const { TreeNode } = require("../../tools/js/structures"); // eslint-disable-line no-unused-vars

class FindElements {
  /**
   * @param {TreeNode} root
   */
  constructor(root) {
    // Rebuild the values top-down (root 0, left 2x + 1, right 2x + 2) and remember them all.
    this.seen = new Set();
    const stack = root ? [[root, 0]] : [];
    while (stack.length) {
      const [node, val] = stack.pop();
      node.val = val;
      this.seen.add(val);
      if (node.left) stack.push([node.left, 2 * val + 1]);
      if (node.right) stack.push([node.right, 2 * val + 2]);
    }
  }

  /**
   * @param {number} target
   * @return {boolean}
   */
  find(target) {
    return this.seen.has(target);
  }
}

module.exports = { FindElements };
