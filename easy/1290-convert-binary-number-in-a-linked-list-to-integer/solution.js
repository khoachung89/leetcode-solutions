const { ListNode } = require("../../tools/js/structures");

/**
 * @param {ListNode} head
 * @return {number}
 */
var getDecimalValue = function (head) {
  let value = 0;
  while (head) {
    value = value * 2 + head.val; // shift left and append the next bit
    head = head.next;
  }
  return value;
};

module.exports = { getDecimalValue };
