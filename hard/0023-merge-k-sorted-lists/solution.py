from typing import List, Optional

from structures import ListNode


class Solution:
    def mergeKLists(self, lists: List[Optional[ListNode]]) -> Optional[ListNode]:
        if not lists:
            return None
        lists = list(lists)
        step = 1
        # Merge neighbours at distance 1, 2, 4, ... until everything is in lists[0].
        while step < len(lists):
            for i in range(0, len(lists) - step, step * 2):
                lists[i] = self._merge(lists[i], lists[i + step])
            step *= 2
        return lists[0]

    @staticmethod
    def _merge(a: Optional[ListNode], b: Optional[ListNode]) -> Optional[ListNode]:
        dummy = tail = ListNode()
        while a and b:
            if a.val <= b.val:
                tail.next, a = a, a.next
            else:
                tail.next, b = b, b.next
            tail = tail.next
        tail.next = a or b
        return dummy.next
