const { ListNode } = require("../../tools/js/structures");

/**
 * @param {ListNode} head
 * @param {number} k
 * @return {ListNode}
 */
var swapNodes = function (head, k) {
  let front = head;
  for (let i = 1; i < k; i++) front = front.next; // k-th node from the start
  let back = head;
  let runner = front;
  while (runner.next) {
    // runner reaches the tail when back is k-th from the end
    runner = runner.next;
    back = back.next;
  }
  [front.val, back.val] = [back.val, front.val];
  return head;
};

module.exports = { swapNodes };
