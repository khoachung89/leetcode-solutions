const { ListNode } = require("../../tools/js/structures");

/**
 * @param {ListNode} head
 * @return {number}
 */
var pairSum = function (head) {
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  let prev = null;
  while (slow) {
    const nxt = slow.next;
    slow.next = prev;
    prev = slow;
    slow = nxt;
  }
  let best = 0;
  let a = head;
  let b = prev;
  while (b) {
    best = Math.max(best, a.val + b.val);
    a = a.next;
    b = b.next;
  }
  return best;
};

module.exports = { pairSum };
