from typing import Optional

from structures import ListNode


class Solution:
    def reverseList(self, head: Optional[ListNode]) -> Optional[ListNode]:
        prev = None  # head of the part already reversed
        cur = head  # first node of the part still to reverse
        while cur is not None:
            nxt = cur.next  # remember the rest before cutting the link
            cur.next = prev
            prev, cur = cur, nxt
        return prev
