from collections import deque
from typing import Optional

from structures import TreeNode


class Solution:
    def isCompleteTree(self, root: Optional[TreeNode]) -> bool:
        # Level-order walk that also enqueues missing children (None).
        # In a complete tree, once we meet a gap, every later slot is a gap too.
        queue = deque([root])
        seen_gap = False
        while queue:
            node = queue.popleft()
            if node is None:
                seen_gap = True
                continue
            if seen_gap:
                return False
            queue.append(node.left)
            queue.append(node.right)
        return True
