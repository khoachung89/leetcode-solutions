from typing import Optional

from structures import ListNode


class Solution:
    def removeNthFromEnd(self, head: Optional[ListNode], n: int) -> Optional[ListNode]:
        dummy = ListNode(0, head)  # lets us remove the head like any other node
        fast = slow = dummy
        for _ in range(n):
            fast = fast.next  # open a gap of n nodes
        while fast.next:
            fast = fast.next
            slow = slow.next
        slow.next = slow.next.next  # slow sits just before the target
        return dummy.next
