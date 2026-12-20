const { ListNode } = require("../../tools/js/structures");

/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var reverseList = function (head) {
  let prev = null; // head of the part already reversed
  let cur = head; // first node of the part still to reverse
  while (cur) {
    const nxt = cur.next; // remember the rest before cutting the link
    cur.next = prev;
    prev = cur;
    cur = nxt;
  }
  return prev;
};

module.exports = { reverseList };
