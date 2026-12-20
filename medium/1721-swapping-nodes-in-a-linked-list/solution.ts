import { ListNode } from "../../tools/ts/structures";

export function swapNodes(head: ListNode | null, k: number): ListNode | null {
  let front = head!;
  for (let i = 1; i < k; i++) front = front.next!; // k-th node from the start
  let back = head!;
  let runner = front;
  while (runner.next) {
    // runner reaches the tail when back is k-th from the end
    runner = runner.next;
    back = back.next!;
  }
  [front.val, back.val] = [back.val, front.val];
  return head;
}
