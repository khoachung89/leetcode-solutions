const { ListNode } = require("../../tools/js/structures");

/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var removeZeroSumSublists = function (head) {
  const dummy = new ListNode(0, head);
  // Pass 1: for each prefix sum, remember the LAST node at which it occurs.
  const last = new Map();
  let total = 0;
  for (let node = dummy; node; node = node.next) {
    total += node.val;
    last.set(total, node);
  }
  // Pass 2: from each node jump past everything up to the last node with the same prefix sum;
  // the skipped stretch sums to zero.
  total = 0;
  for (let node = dummy; node; node = node.next) {
    total += node.val;
    node.next = last.get(total).next;
  }
  return dummy.next;
};

module.exports = { removeZeroSumSublists };
