from typing import Optional

from structures import TreeNode


class Solution:
    def reverseOddLevels(self, root: Optional[TreeNode]) -> Optional[TreeNode]:
        # Walk mirror-image pairs of nodes; on an odd level the two values trade places.
        stack = [(root.left, root.right, 1)] if root else []
        while stack:
            a, b, level = stack.pop()
            if a is None:
                continue  # perfect tree: b is None too
            if level % 2 == 1:
                a.val, b.val = b.val, a.val
            stack.append((a.left, b.right, level + 1))
            stack.append((a.right, b.left, level + 1))
        return root
