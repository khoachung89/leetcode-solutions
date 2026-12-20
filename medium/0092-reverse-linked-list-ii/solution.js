const { ListNode } = require("../../tools/js/structures");

/**
 * @param {ListNode} head
 * @param {number} left
 * @param {number} right
 * @return {ListNode}
 */
var reverseBetween = function (head, left, right) {
  const dummy = new ListNode(0, head);
  let before = dummy;
  for (let k = 1; k < left; k++) before = before.next; // node just before position `left`
  const first = before.next; // will end up last in the reversed part
  // Move the node after `first` to the front of the section, right - left times.
  for (let k = 0; k < right - left; k++) {
    const moved = first.next;
    first.next = moved.next;
    moved.next = before.next;
    before.next = moved;
  }
  return dummy.next;
};

module.exports = { reverseBetween };
