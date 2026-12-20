from typing import Optional

from structures import ListNode


class Solution:
    def partition(self, head: Optional[ListNode], x: int) -> Optional[ListNode]:
        before = before_tail = ListNode()  # nodes with val < x
        after = after_tail = ListNode()  # nodes with val >= x
        node = head
        while node:
            if node.val < x:
                before_tail.next = node
                before_tail = node
            else:
                after_tail.next = node
                after_tail = node
            node = node.next
        after_tail.next = None  # the last kept node may still point into the old list
        before_tail.next = after.next
        return before.next
