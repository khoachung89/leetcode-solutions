from typing import Optional

from structures import ListNode


class Solution:
    def mergeInBetween(self, list1: ListNode, a: int, b: int, list2: ListNode) -> ListNode:
        # before: the node at index a - 1 (a >= 1, so it exists).
        before = list1
        for _ in range(a - 1):
            before = before.next
        # after: the node at index b + 1, the first node we keep after the cut.
        after = before
        for _ in range(b - a + 2):
            after = after.next
        before.next = list2
        tail = list2
        while tail.next:
            tail = tail.next
        tail.next = after
        return list1
