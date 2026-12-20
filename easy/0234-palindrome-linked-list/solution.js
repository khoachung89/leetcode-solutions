const { ListNode } = require("../../tools/js/structures");

/**
 * @param {ListNode} head
 * @return {boolean}
 */
var isPalindrome = function (head) {
  // 1. Find the middle: slow moves 1 step, fast moves 2.
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  // 2. Reverse the second half (starting at slow).
  const reverse = (node) => {
    let prev = null;
    while (node) {
      const nxt = node.next;
      node.next = prev;
      prev = node;
      node = nxt;
    }
    return prev;
  };
  const tail = reverse(slow);
  // 3. Compare the first half with the reversed second half.
  let ok = true;
  for (let l = head, r = tail; r; l = l.next, r = r.next) {
    if (l.val !== r.val) {
      ok = false;
      break;
    }
  }
  // 4. Restore the list so the caller's input is unchanged.
  reverse(tail);
  return ok;
};

module.exports = { isPalindrome };
