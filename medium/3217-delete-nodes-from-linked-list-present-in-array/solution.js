const { ListNode } = require("../../tools/js/structures");

/**
 * @param {number[]} nums
 * @param {ListNode} head
 * @return {ListNode}
 */
var modifiedList = function (nums, head) {
  const remove = new Set(nums);
  const dummy = new ListNode(0, head); // a node before the head, so removing the head is not a special case
  let prev = dummy;
  while (prev.next) {
    if (remove.has(prev.next.val)) prev.next = prev.next.next; // unlink; stay on prev
    else prev = prev.next;
  }
  return dummy.next;
};

module.exports = { modifiedList };
