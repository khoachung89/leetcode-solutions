const { ListNode } = require("../../tools/js/structures");

/**
 * @param {ListNode} node
 * @return {void} Do not return anything, modify node in-place instead.
 */
var deleteNode = function (node) {
  // We cannot reach the previous node, so become the next node and unlink it instead.
  node.val = node.next.val;
  node.next = node.next.next;
};

module.exports = { deleteNode };
