const { ListNode } = require("../../tools/js/structures");

/**
 * @param {ListNode} head
 * @param {number} n
 * @return {ListNode}
 */
var removeNthFromEnd = function (head, n) {
  const dummy = new ListNode(0, head); // lets us remove the head like any other node
  let fast = dummy;
  let slow = dummy;
  for (let i = 0; i < n; i++) fast = fast.next; // open a gap of n nodes
  while (fast.next) {
    fast = fast.next;
    slow = slow.next;
  }
  slow.next = slow.next.next; // slow sits just before the target
  return dummy.next;
};

module.exports = { removeNthFromEnd };
