const { ListNode } = require("../../tools/js/structures");

/**
 * @param {ListNode} head
 * @param {number[]} nums
 * @return {number}
 */
var numComponents = function (head, nums) {
  const wanted = new Set(nums);
  let count = 0;
  for (let node = head; node; node = node.next) {
    // A component ends here: this node is wanted and the next one is not.
    if (wanted.has(node.val) && (!node.next || !wanted.has(node.next.val))) count++;
  }
  return count;
};

module.exports = { numComponents };
