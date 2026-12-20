from typing import Optional

from structures import TreeNode


class Solution:
    def removeLeafNodes(self, root: Optional[TreeNode], target: int) -> Optional[TreeNode]:
        def doomed(node: Optional[TreeNode]) -> bool:
            # A node (already pruned below) that is now a leaf holding target.
            return node is not None and node.left is None and node.right is None and node.val == target

        # Reverse of a root-right-left preorder lists every child before its parent,
        # so each node is handled after its subtrees are already pruned.
        order, stack = [], [root] if root else []
        while stack:
            node = stack.pop()
            order.append(node)
            if node.left:
                stack.append(node.left)
            if node.right:
                stack.append(node.right)
        for node in reversed(order):
            if doomed(node.left):
                node.left = None
            if doomed(node.right):
                node.right = None
        return None if doomed(root) else root
