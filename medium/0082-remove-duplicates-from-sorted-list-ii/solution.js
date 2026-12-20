const { ListNode } = require("../../tools/js/structures");

/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var deleteDuplicates = function (head) {
  const dummy = new ListNode(0, head);
  let prev = dummy; // last node known to be kept
  while (prev.next) {
    let node = prev.next;
    if (node.next && node.next.val === node.val) {
      // skip the whole run of this value
      const value = node.val;
      while (node && node.val === value) node = node.next;
      prev.next = node;
    } else {
      prev = node;
    }
  }
  return dummy.next;
};

module.exports = { deleteDuplicates };
