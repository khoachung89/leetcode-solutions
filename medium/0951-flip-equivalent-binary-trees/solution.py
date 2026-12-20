from typing import Optional

from structures import TreeNode


class Solution:
    def flipEquiv(self, root1: Optional[TreeNode], root2: Optional[TreeNode]) -> bool:
        # Iterative: each stack entry is a pair of subtrees that must be flip equivalent.
        stack = [(root1, root2)]
        while stack:
            a, b = stack.pop()
            if a is None and b is None:
                continue
            if a is None or b is None or a.val != b.val:
                return False
            # Values are unique, so the left child of a decides which child of b it pairs with.
            a_left = a.left.val if a.left else None
            b_left = b.left.val if b.left else None
            if a_left == b_left:
                stack.append((a.left, b.left))
                stack.append((a.right, b.right))
            else:
                stack.append((a.left, b.right))
                stack.append((a.right, b.left))
        return True
