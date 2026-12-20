/**
 * @param {TreeLinkNode} root
 * @return {TreeLinkNode}
 */
var connect = function (root) {
  let leftmost = root;
  while (leftmost && leftmost.left) {
    // Walk the current level through next pointers and wire up the level below.
    for (let head = leftmost; head; head = head.next) {
      head.left.next = head.right;
      if (head.next) head.right.next = head.next.left;
    }
    leftmost = leftmost.left;
  }
  return root;
};

module.exports = { connect };
