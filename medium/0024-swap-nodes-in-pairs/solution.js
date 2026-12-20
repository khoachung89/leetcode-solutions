const { ListNode } = require("../../tools/js/structures");

/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var swapPairs = function (head) {
  const dummy = new ListNode(0, head);
  let prev = dummy;
  while (prev.next && prev.next.next) {
    const first = prev.next;
    const second = prev.next.next;
    // prev -> first -> second -> rest  becomes  prev -> second -> first -> rest
    first.next = second.next;
    second.next = first;
    prev.next = second;
    prev = first; // first is now the tail of the swapped pair
  }
  return dummy.next;
};

module.exports = { swapPairs };
