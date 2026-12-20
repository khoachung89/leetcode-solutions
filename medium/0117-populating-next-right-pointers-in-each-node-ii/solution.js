const { TreeLinkNode } = require("../../tools/js/structures");

/**
 * @param {TreeLinkNode} root
 * @return {TreeLinkNode}
 */
var connect = function (root) {
  let level = root;
  while (level) {
    // Build the next level as a linked list hanging from a dummy head.
    const dummy = new TreeLinkNode(0);
    let tail = dummy;
    for (let node = level; node; node = node.next) {
      if (node.left) {
        tail.next = node.left;
        tail = tail.next;
      }
      if (node.right) {
        tail.next = node.right;
        tail = tail.next;
      }
    }
    level = dummy.next;
  }
  return root;
};

module.exports = { connect };
