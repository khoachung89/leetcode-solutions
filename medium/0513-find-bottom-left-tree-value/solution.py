from collections import deque
from typing import Optional

from structures import TreeNode


class Solution:
    def findBottomLeftValue(self, root: Optional[TreeNode]) -> int:
        # BFS that enqueues the right child before the left one: within every level
        # nodes come out right to left, so the very last node dequeued is the
        # leftmost node of the deepest level.
        queue = deque([root])
        node = root
        while queue:
            node = queue.popleft()
            if node.right:
                queue.append(node.right)
            if node.left:
                queue.append(node.left)
        return node.val
