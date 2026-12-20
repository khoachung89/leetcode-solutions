from typing import Optional

from structures import ListNode


class Solution:
    def insertionSortList(self, head: Optional[ListNode]) -> Optional[ListNode]:
        dummy = ListNode(0, head)
        last = head  # last node of the sorted prefix
        while last and last.next:
            cur = last.next
            if cur.val >= last.val:
                last = cur  # already in place, the sorted prefix just grows
                continue
            last.next = cur.next  # unlink cur
            prev = dummy
            while prev.next.val <= cur.val:
                prev = prev.next
            cur.next = prev.next
            prev.next = cur
        return dummy.next
