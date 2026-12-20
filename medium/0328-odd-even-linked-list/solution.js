const { ListNode } = require("../../tools/js/structures");

/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var oddEvenList = function (head) {
  if (!head) return head;
  let odd = head;
  let even = head.next;
  const evenHead = even;
  while (even && even.next) {
    odd.next = even.next; // next odd-position node
    odd = odd.next;
    even.next = odd.next; // next even-position node
    even = even.next;
  }
  odd.next = evenHead;
  return head;
};

module.exports = { oddEvenList };
