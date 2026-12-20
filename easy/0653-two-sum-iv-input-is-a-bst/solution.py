from typing import Optional

from structures import TreeNode


class Solution:
    def findTarget(self, root: Optional[TreeNode], k: int) -> bool:
        # Walk the tree once; for each value check whether its partner k - val was seen.
        seen = set()
        stack = [root] if root else []
        while stack:
            node = stack.pop()
            if k - node.val in seen:
                return True
            seen.add(node.val)
            if node.left:
                stack.append(node.left)
            if node.right:
                stack.append(node.right)
        return False
