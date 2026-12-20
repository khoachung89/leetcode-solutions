const { ListNode } = require("../../tools/js/structures");

/**
 * @param {ListNode} list1
 * @param {number} a
 * @param {number} b
 * @param {ListNode} list2
 * @return {ListNode}
 */
var mergeInBetween = function (list1, a, b, list2) {
  // before: the node at index a - 1 (a >= 1, so it exists).
  let before = list1;
  for (let i = 0; i < a - 1; i++) before = before.next;
  // after: the node at index b + 1, the first node we keep after the cut.
  let after = before;
  for (let i = 0; i < b - a + 2; i++) after = after.next;
  before.next = list2;
  let tail = list2;
  while (tail.next) tail = tail.next;
  tail.next = after;
  return list1;
};

module.exports = { mergeInBetween };
