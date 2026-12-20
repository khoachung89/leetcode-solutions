import { ListNode } from "../../tools/ts/structures";

export class Solution {
  private head: ListNode | null; // keep only the head: O(1) extra memory

  constructor(head: ListNode | null) {
    this.head = head;
  }

  getRandom(): number {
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
