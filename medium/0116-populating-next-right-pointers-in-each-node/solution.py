from typing import Optional

from structures import TreeLinkNode


class Solution:
    def connect(self, root: Optional[TreeLinkNode]) -> Optional[TreeLinkNode]:
        leftmost = root
        while leftmost and leftmost.left:
            # Walk the current level through next pointers and wire up the level below.
            head = leftmost
            while head:
                head.left.next = head.right
                if head.next:
                    head.right.next = head.next.left
                head = head.next
            leftmost = leftmost.left
        return root
