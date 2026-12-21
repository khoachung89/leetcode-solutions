from typing import Optional

from structures import ListNode


class Solution:
    def insertGreatestCommonDivisors(self, head: Optional[ListNode]) -> Optional[ListNode]:
        def gcd(a: int, b: int) -> int:
            while b:
                a, b = b, a % b
            return a

        node = head
        while node and node.next:
            nxt = node.next
            # Splice a new node between the pair, then jump past it.
            node.next = ListNode(gcd(node.val, nxt.val), nxt)
            node = nxt
        return head
