const { ListNode } = require("../../tools/js/structures");

/**
 * @param {ListNode} head
 * @param {number} k
 * @return {ListNode[]}
 */
var splitListToParts = function (head, k) {
  let length = 0;
  for (let node = head; node; node = node.next) length++;
  const size = Math.floor(length / k);
  const extra = length % k; // the first `extra` parts get one more node

  const parts = [];
  let node = head;
  for (let i = 0; i < k; i++) {
    parts.push(node);
    const partLen = size + (i < extra ? 1 : 0);
    for (let j = 0; j < partLen - 1; j++) node = node.next;
    if (node && partLen > 0) {
      const next = node.next;
      node.next = null;
      node = next;
    }
  }
  return parts;
};

module.exports = { splitListToParts };
