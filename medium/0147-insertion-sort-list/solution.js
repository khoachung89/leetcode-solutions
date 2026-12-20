const { ListNode } = require("../../tools/js/structures");

/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var insertionSortList = function (head) {
  const dummy = new ListNode(0, head);
  let last = head; // last node of the sorted prefix
  while (last && last.next) {
    const cur = last.next;
    if (cur.val >= last.val) {
      last = cur; // already in place, the sorted prefix just grows
      continue;
    }
    last.next = cur.next; // unlink cur
    let prev = dummy;
    while (prev.next.val <= cur.val) prev = prev.next;
    cur.next = prev.next;
    prev.next = cur;
  }
  return dummy.next;
};

module.exports = { insertionSortList };
