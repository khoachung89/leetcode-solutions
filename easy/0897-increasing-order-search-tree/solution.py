from typing import Optional

from structures import TreeNode


class Solution:
    def increasingBST(self, root: Optional[TreeNode]) -> Optional[TreeNode]:
        dummy = TreeNode(0)
        tail = dummy  # last node placed on the right-leaning chain
        stack = []
        node = root
        # Iterative in-order traversal: nodes come out in increasing order.
        while stack or node:
            while node:
                stack.append(node)
                node = node.left
            node = stack.pop()
            node.left = None  # its left subtree is already on the chain
            tail.right = node
            tail = node
            node = node.right
        return dummy.right
