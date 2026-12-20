const { ListNode } = require("../../tools/js/structures");

/**
 * @param {ListNode} head
 * @param {number} x
 * @return {ListNode}
 */
var partition = function (head, x) {
  const before = new ListNode(); // nodes with val < x
  const after = new ListNode(); // nodes with val >= x
  let beforeTail = before;
  let afterTail = after;
  for (let node = head; node; node = node.next) {
    if (node.val < x) {
      beforeTail.next = node;
      beforeTail = node;
    } else {
      afterTail.next = node;
      afterTail = node;
    }
  }
  afterTail.next = null; // the last kept node may still point into the old list
  beforeTail.next = after.next;
  return before.next;
};

module.exports = { partition };
