from typing import Optional

from structures import ListNode


class Solution:
    def removeNodes(self, head: Optional[ListNode]) -> Optional[ListNode]:
        def reverse(node: Optional[ListNode]) -> Optional[ListNode]:
            prev = None
            while node:
                node.next, prev, node = prev, node, node.next
            return prev

        # Read from the right: a node survives iff it is >= every value after it,
        # i.e. >= the running maximum seen so far in reversed order.
        rev = reverse(head)
        keep = rev
        node = rev.next
        while node:
            if node.val >= keep.val:
                keep.next = node
                keep = node
            node = node.next
        keep.next = None
        return reverse(rev)
