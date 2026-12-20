const { ListNode } = require("../../tools/js/structures");

/**
 * @param {ListNode} headA
 * @param {ListNode} headB
 * @return {ListNode}
 */
var getIntersectionNode = function (headA, headB) {
  // Each pointer walks its own list, then the other one. Both travel lenA + lenB nodes,
  // so they reach the shared node together (or both reach null when the lists never meet).
  let a = headA;
  let b = headB;
  while (a !== b) {
    a = a ? a.next : headB;
    b = b ? b.next : headA;
  }
  return a;
};

module.exports = { getIntersectionNode };
