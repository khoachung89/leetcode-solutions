const { ListNode } = require("../../tools/js/structures");

/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var mergeNodes = function (head) {
  const dummy = new ListNode();
  let tail = dummy;
  let total = 0;
  for (let node = head.next; node; node = node.next) {
    if (node.val === 0) {
      tail.next = new ListNode(total);
      tail = tail.next;
      total = 0;
    } else {
      total += node.val;
    }
  }
  return dummy.next;
};

module.exports = { mergeNodes };
