const { ListNode } = require("../../tools/js/structures");

/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var doubleIt = function (head) {
  // A leading digit of 5 or more carries into a new front digit.
  if (head.val >= 5) head = new ListNode(0, head);
  for (let node = head; node; node = node.next) {
    // The carry into this digit comes only from the next digit being >= 5.
    const carry = node.next && node.next.val >= 5 ? 1 : 0;
    node.val = ((node.val * 2) % 10) + carry;
  }
  return head;
};

module.exports = { doubleIt };
