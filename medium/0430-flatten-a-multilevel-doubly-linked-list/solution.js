/**
 * LeetCode calls this class Node; here it is MultilevelNode (tools/js/structures.js):
 * function MultilevelNode(val, prev, next, child) { ... }
 */

/**
 * @param {MultilevelNode|null} head
 * @return {MultilevelNode|null}
 */
var flatten = function (head) {
  for (let node = head; node; node = node.next) {
    // deeper children are met (and spliced) as the walk reaches them
    if (!node.child) continue;
    const child = node.child;
    let tail = child;
    while (tail.next) tail = tail.next; // the last node of the child's level
    // Splice the child's level between node and node.next.
    tail.next = node.next;
    if (node.next) node.next.prev = tail;
    node.next = child;
    child.prev = node;
    node.child = null;
  }
  return head;
};

module.exports = { flatten };
