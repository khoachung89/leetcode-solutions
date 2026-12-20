const { ListNode } = require("../../tools/js/structures");

// Cut the list after `size` nodes and return the head of the rest.
function split(head, size) {
  for (let i = 1; head && i < size; i++) head = head.next;
  if (!head) return null;
  const rest = head.next;
  head.next = null;
  return rest;
}

// Append the merge of sorted lists a and b after tail; return the new tail.
function merge(a, b, tail) {
  while (a && b) {
    if (a.val <= b.val) {
      tail.next = a;
      a = a.next;
    } else {
      tail.next = b;
      b = b.next;
    }
    tail = tail.next;
  }
  tail.next = a || b;
  while (tail.next) tail = tail.next;
  return tail;
}

/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var sortList = function (head) {
  let n = 0;
  for (let node = head; node; node = node.next) n++;
  const dummy = new ListNode(0, head);
  for (let size = 1; size < n; size *= 2) {
    // One pass: merge neighbouring sorted runs of length `size`.
    let tail = dummy;
    let cur = dummy.next;
    while (cur) {
      const left = cur;
      const right = split(left, size);
      cur = split(right, size);
      tail = merge(left, right, tail);
    }
  }
  return dummy.next;
};

module.exports = { sortList };
