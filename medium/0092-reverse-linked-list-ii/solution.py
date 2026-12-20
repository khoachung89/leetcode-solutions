from typing import Optional

from structures import ListNode


class Solution:
    def reverseBetween(self, head: Optional[ListNode], left: int, right: int) -> Optional[ListNode]:
        dummy = ListNode(0, head)
        before = dummy
        for _ in range(left - 1):
            before = before.next  # node just before position `left`
        first = before.next  # will end up last in the reversed part
        # Move the node after `first` to the front of the section, right - left times.
        for _ in range(right - left):
            moved = first.next
            first.next = moved.next
            moved.next = before.next
            before.next = moved
        return dummy.next
