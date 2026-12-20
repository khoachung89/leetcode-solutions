from typing import Optional

from structures import TreeNode


class Solution:
    def isSymmetric(self, root: Optional[TreeNode]) -> bool:
        if root is None:
            return True
        # Pairs of nodes that must mirror each other: outer with outer, inner with inner.
        stack = [(root.left, root.right)]
        while stack:
            a, b = stack.pop()
            if a is None and b is None:
                continue
            if a is None or b is None or a.val != b.val:
                return False
            stack.append((a.left, b.right))  # outer pair
            stack.append((a.right, b.left))  # inner pair
        return True
