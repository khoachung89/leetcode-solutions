from typing import Optional

from structures import ListNode


class Solution:
    def removeZeroSumSublists(self, head: Optional[ListNode]) -> Optional[ListNode]:
        dummy = ListNode(0, head)
        # Pass 1: for each prefix sum, remember the LAST node at which it occurs.
        last = {}
        total = 0
        node = dummy
        while node:
            total += node.val
            last[total] = node
            node = node.next
        # Pass 2: from each node jump past everything up to the last node with the same prefix sum;
        # the skipped stretch sums to zero.
        total = 0
        node = dummy
        while node:
            total += node.val
            node.next = last[total].next
            node = node.next
        return dummy.next
