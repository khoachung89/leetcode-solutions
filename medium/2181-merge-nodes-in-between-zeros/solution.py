from typing import Optional

from structures import ListNode


class Solution:
    def mergeNodes(self, head: Optional[ListNode]) -> Optional[ListNode]:
        dummy = tail = ListNode()
        total = 0
        node = head.next  # skip the leading zero
        while node:
            if node.val == 0:
                tail.next = ListNode(total)
                tail = tail.next
                total = 0
            else:
                total += node.val
            node = node.next
        return dummy.next
