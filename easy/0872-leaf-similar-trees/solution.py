from typing import List, Optional

from structures import TreeNode


class Solution:
    def leafSimilar(self, root1: Optional[TreeNode], root2: Optional[TreeNode]) -> bool:
        return self._leaves(root1) == self._leaves(root2)

    def _leaves(self, root: Optional[TreeNode]) -> List[int]:
        # Iterative DFS; pushing right before left visits leaves from left to right.
        leaves = []
        stack = [root] if root else []
        while stack:
            node = stack.pop()
            if not node.left and not node.right:
                leaves.append(node.val)
            if node.right:
                stack.append(node.right)
            if node.left:
                stack.append(node.left)
        return leaves
