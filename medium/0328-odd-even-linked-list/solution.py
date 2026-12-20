from typing import Optional

from structures import ListNode


class Solution:
    def oddEvenList(self, head: Optional[ListNode]) -> Optional[ListNode]:
        if not head:
            return head
        odd, even = head, head.next
        even_head = even
        while even and even.next:
            odd.next = even.next  # next odd-position node
            odd = odd.next
            even.next = odd.next  # next even-position node
            even = even.next
        odd.next = even_head
        return head
