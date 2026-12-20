from typing import List, Optional

from structures import ListNode


class Solution:
    def nodesBetweenCriticalPoints(self, head: Optional[ListNode]) -> List[int]:
        first = last = -1
        min_gap = float("inf")
        prev, cur, index = head, head.next if head else None, 1
        while cur and cur.next:
            nxt = cur.next
            if (cur.val > prev.val and cur.val > nxt.val) or (cur.val < prev.val and cur.val < nxt.val):
                if first == -1:
                    first = index
                else:
                    min_gap = min(min_gap, index - last)
                last = index
            prev, cur, index = cur, nxt, index + 1
        if first == last:  # zero or one critical point
            return [-1, -1]
        return [min_gap, last - first]
