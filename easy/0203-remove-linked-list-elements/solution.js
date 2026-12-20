const { ListNode } = require("../../tools/js/structures");

/**
 * @param {ListNode} head
 * @param {number} val
 * @return {ListNode}
 */
var removeElements = function (head, val) {
  const dummy = new ListNode(0, head); // a node before the head, so removing the head is not a special case
  let prev = dummy;
  while (prev.next) {
    if (prev.next.val === val) {
      prev.next = prev.next.next; // unlink; stay on prev to check the new next node
    } else {
      prev = prev.next;
    }
  }
  return dummy.next;
};

module.exports = { removeElements };
