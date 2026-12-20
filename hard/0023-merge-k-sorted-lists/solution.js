const { ListNode } = require("../../tools/js/structures");

function merge(a, b) {
  const dummy = new ListNode();
  let tail = dummy;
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
  return dummy.next;
}

/**
 * @param {ListNode[]} lists
 * @return {ListNode}
 */
var mergeKLists = function (lists) {
  if (lists.length === 0) return null;
  lists = lists.slice();
  // Merge neighbours at distance 1, 2, 4, ... until everything is in lists[0].
  for (let step = 1; step < lists.length; step *= 2) {
    for (let i = 0; i + step < lists.length; i += step * 2) {
      lists[i] = merge(lists[i], lists[i + step]);
    }
  }
  return lists[0];
};

module.exports = { mergeKLists };
