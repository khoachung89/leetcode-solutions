from typing import Optional

from structures import ListNode


class Solution:
    def getIntersectionNode(self, headA: ListNode, headB: ListNode) -> Optional[ListNode]:
        # Each pointer walks its own list, then the other one. Both travel lenA + lenB nodes,
        # so they reach the shared node together (or both reach None when the lists never meet).
        a, b = headA, headB
        while a is not b:
            a = a.next if a is not None else headB
            b = b.next if b is not None else headA
        return a
