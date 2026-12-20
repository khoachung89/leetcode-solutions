const { ListNode } = require("../../tools/js/structures");

/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var removeNodes = function (head) {
  const reverse = (node) => {
    let prev = null;
    while (node) {
      const next = node.next;
      node.next = prev;
      prev = node;
      node = next;
    }
    return prev;
  };

  // Read from the right: a node survives iff it is >= every value after it,
  // i.e. >= the running maximum seen so far in reversed order.
  const rev = reverse(head);
  let keep = rev;
  let node = rev.next;
  while (node) {
    if (node.val >= keep.val) {
      keep.next = node;
      keep = node;
    }
    node = node.next;
  }
  keep.next = null;
  return reverse(rev);
};

module.exports = { removeNodes };
