from typing import Optional

from structures import MultilevelNode  # LeetCode calls this class Node


class Solution:
    def flatten(self, head: Optional[MultilevelNode]) -> Optional[MultilevelNode]:
        node = head
        while node:
            if node.child:
                child = node.child
                tail = child
                while tail.next:  # the last node of the child's level
                    tail = tail.next
                # Splice the child's level between node and node.next.
                tail.next = node.next
                if node.next:
                    node.next.prev = tail
                node.next = child
                child.prev = node
                node.child = None
            node = node.next  # deeper children are met (and spliced) as the walk reaches them
        return head
