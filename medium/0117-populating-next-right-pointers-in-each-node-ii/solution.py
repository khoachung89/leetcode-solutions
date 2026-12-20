from typing import Optional

from structures import TreeLinkNode


class Solution:
    def connect(self, root: Optional[TreeLinkNode]) -> Optional[TreeLinkNode]:
        level = root
        while level:
            # Build the next level as a linked list hanging from a dummy head.
            dummy = TreeLinkNode(0)
            tail = dummy
            node = level
            while node:
                if node.left:
                    tail.next = node.left
                    tail = tail.next
                if node.right:
                    tail.next = node.right
                    tail = tail.next
                node = node.next
            level = dummy.next
        return root
