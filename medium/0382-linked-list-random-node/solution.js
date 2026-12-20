/**
 * Definition for singly-linked list (tools/js/structures.js):
 * function ListNode(val, next) { this.val = val; this.next = next; }
 */
class Solution {
  /**
   * @param {ListNode} head
   */
  constructor(head) {
    this.head = head; // keep only the head: O(1) extra memory
  }

  /** @return {number} */
  getRandom() {
    // Reservoir sampling with a reservoir of one: the k-th node replaces the choice with
    // probability 1/k, which leaves every node chosen with probability 1/n in the end.
    let chosen = 0;
    let k = 0;
    for (let node = this.head; node; node = node.next) {
      k++;
      if (Math.floor(Math.random() * k) === 0) chosen = node.val;
    }
    return chosen;
  }
}

module.exports = { Solution };
