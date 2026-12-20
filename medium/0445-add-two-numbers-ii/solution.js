const { ListNode } = require("../../tools/js/structures");

/**
 * @param {ListNode} l1
 * @param {ListNode} l2
 * @return {ListNode}
 */
var addTwoNumbers = function (l1, l2) {
  // the most significant digit comes first, so read digits onto stacks
  const s1 = [];
  const s2 = [];
  for (; l1; l1 = l1.next) s1.push(l1.val);
  for (; l2; l2 = l2.next) s2.push(l2.val);
  let head = null;
  let carry = 0;
  while (s1.length || s2.length || carry) {
    const total = carry + (s1.length ? s1.pop() : 0) + (s2.length ? s2.pop() : 0);
    carry = Math.floor(total / 10);
    head = new ListNode(total % 10, head); // build the result from its last digit, prepending
  }
  return head;
};

module.exports = { addTwoNumbers };
