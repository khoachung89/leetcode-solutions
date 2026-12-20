from typing import Optional

from structures import ListNode


class Solution:
    def swapNodes(self, head: Optional[ListNode], k: int) -> Optional[ListNode]:
        front = head
        for _ in range(k - 1):
            front = front.next  # k-th node from the start
        back, runner = head, front
        while runner.next:  # runner reaches the tail when back is k-th from the end
            runner = runner.next
            back = back.next
        front.val, back.val = back.val, front.val
        return head
