from typing import Optional

from structures import TreeNode


class Solution:
    def addOneRow(self, root: Optional[TreeNode], val: int, depth: int) -> Optional[TreeNode]:
        if depth == 1:
            return TreeNode(val, root, None)  # the old tree hangs as the left child
        level = [root]  # nodes at depth 1
        for _ in range(depth - 2):  # walk down to depth - 1
            level = [c for node in level for c in (node.left, node.right) if c]
        for node in level:
            node.left = TreeNode(val, node.left, None)
            node.right = TreeNode(val, None, node.right)
        return root
