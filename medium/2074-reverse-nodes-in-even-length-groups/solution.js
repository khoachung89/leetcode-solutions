const { ListNode } = require("../../tools/js/structures");

/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var reverseEvenLengthGroups = function (head) {
  let prev = head; // the first group (one node) is never reversed
  let size = 2;
  while (prev && prev.next) {
    // count the nodes of this group (the last group may be short)
    let count = 0;
    let node = prev.next;
    while (node && count < size) {
      count++;
      node = node.next;
    }
    const first = prev.next;
    if (count % 2 === 0) {
      // reverse `count` nodes, hooking the last one to the node after the group
      let p = node;
      let c = first;
      for (let i = 0; i < count; i++) {
        const next = c.next;
        c.next = p;
        p = c;
        c = next;
      }
      prev.next = p;
      prev = first; // the old first node is now the group's tail
    } else {
      for (let i = 0; i < count; i++) prev = prev.next;
    }
    size++;
  }
  return head;
};

module.exports = { reverseEvenLengthGroups };
