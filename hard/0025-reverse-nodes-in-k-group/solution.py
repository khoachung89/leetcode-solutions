from typing import Optional

from structures import ListNode


class Solution:
    def reverseKGroup(self, head: Optional[ListNode], k: int) -> Optional[ListNode]:
        dummy = ListNode(0, head)
        group_prev = dummy  # node just before the current group
        while True:
            # Find the k-th node of this group; stop if fewer than k remain.
            kth = group_prev
            for _ in range(k):
                kth = kth.next
                if kth is None:
                    return dummy.next
            group_next = kth.next
            # Reverse the group in place, pointing its first node at group_next.
            prev, cur = group_next, group_prev.next
            while cur is not group_next:
                cur.next, prev, cur = prev, cur, cur.next
            first = group_prev.next  # old first node, now the group's tail
            group_prev.next = kth  # kth is the group's new head
            group_prev = first
