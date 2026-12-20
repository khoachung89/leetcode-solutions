const { ListNode } = require("../../tools/js/structures");

/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var deleteDuplicates = function (head) {
  let node = head;
  while (node && node.next) {
    if (node.next.val === node.val) node.next = node.next.next; // unlink the copy, stay on node
    else node = node.next;
  }
  return head;
};

module.exports = { deleteDuplicates };
