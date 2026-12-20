from typing import Optional

from structures import ListNode


class Solution:
    def sortList(self, head: Optional[ListNode]) -> Optional[ListNode]:
        n = 0
        node = head
        while node:
            n += 1
            node = node.next
        dummy = ListNode(0, head)
        size = 1
        while size < n:
            # One pass: merge neighbouring sorted runs of length `size`.
            tail = dummy
            cur = dummy.next
            while cur:
                left = cur
                right = self._split(left, size)
                cur = self._split(right, size)
                tail = self._merge(left, right, tail)
            size *= 2
        return dummy.next

    @staticmethod
    def _split(head, size):
        """Cut the list after `size` nodes and return the head of the rest."""
        for _ in range(size - 1):
            if head is None:
                break
            head = head.next
        if head is None:
            return None
        rest = head.next
        head.next = None
        return rest

    @staticmethod
    def _merge(a, b, tail):
        """Append the merge of sorted lists a and b after tail; return the new tail."""
        while a and b:
            if a.val <= b.val:
                tail.next = a
                a = a.next
            else:
                tail.next = b
                b = b.next
            tail = tail.next
        tail.next = a if a else b
        while tail.next:
            tail = tail.next
        return tail
