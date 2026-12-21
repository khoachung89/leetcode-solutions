from typing import Optional

from structures import ListNode


class Solution:
    def doubleIt(self, head: Optional[ListNode]) -> Optional[ListNode]:
        # A leading digit of 5 or more carries into a new front digit.
        if head.val >= 5:
            head = ListNode(0, head)
        node = head
        while node:
            # The carry into this digit comes only from the next digit being >= 5.
            carry = 1 if node.next and node.next.val >= 5 else 0
            node.val = node.val * 2 % 10 + carry
            node = node.next
        return head
