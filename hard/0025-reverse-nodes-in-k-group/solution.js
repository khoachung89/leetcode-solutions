const { ListNode } = require("../../tools/js/structures");

/**
 * @param {ListNode} head
 * @param {number} k
 * @return {ListNode}
 */
var reverseKGroup = function (head, k) {
  const dummy = new ListNode(0, head);
  let groupPrev = dummy; // node just before the current group
  while (true) {
    // Find the k-th node of this group; stop if fewer than k remain.
    let kth = groupPrev;
    for (let i = 0; i < k; i++) {
      kth = kth.next;
      if (!kth) return dummy.next;
    }
    const groupNext = kth.next;
    // Reverse the group in place, pointing its first node at groupNext.
    let prev = groupNext;
    let cur = groupPrev.next;
    while (cur !== groupNext) {
      const next = cur.next;
      cur.next = prev;
      prev = cur;
      cur = next;
    }
    const first = groupPrev.next; // old first node, now the group's tail
    groupPrev.next = kth; // kth is the group's new head
    groupPrev = first;
  }
};

module.exports = { reverseKGroup };
