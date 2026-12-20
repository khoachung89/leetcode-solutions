from typing import Optional

from structures import ListNode


class Solution:
    def swapPairs(self, head: Optional[ListNode]) -> Optional[ListNode]:
        dummy = prev = ListNode(0, head)
        while prev.next and prev.next.next:
            first, second = prev.next, prev.next.next
            # prev -> first -> second -> rest  becomes  prev -> second -> first -> rest
            first.next = second.next
            second.next = first
            prev.next = second
            prev = first  # first is now the tail of the swapped pair
        return dummy.next
