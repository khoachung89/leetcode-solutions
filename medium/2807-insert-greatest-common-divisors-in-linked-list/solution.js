const { ListNode } = require("../../tools/js/structures");

const gcd = (a, b) => {
  while (b) [a, b] = [b, a % b];
  return a;
};

/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var insertGreatestCommonDivisors = function (head) {
  let node = head;
  while (node && node.next) {
    const nxt = node.next;
    // Splice a new node between the pair, then jump past it.
    node.next = new ListNode(gcd(node.val, nxt.val), nxt);
    node = nxt;
  }
  return head;
};

module.exports = { insertGreatestCommonDivisors };
