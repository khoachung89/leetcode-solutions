from typing import List, Optional

from structures import TreeNode


class Solution:
    def preorderTraversal(self, root: Optional[TreeNode]) -> List[int]:
        result = []
        stack = [root] if root else []
        while stack:
            node = stack.pop()
            result.append(node.val)  # visit the node first
            # push right before left so the left subtree is popped first
            if node.right:
                stack.append(node.right)
            if node.left:
                stack.append(node.left)
        return result
