from typing import List, Optional

from structures import TreeNode


class Solution:
    def inorderTraversal(self, root: Optional[TreeNode]) -> List[int]:
        result = []
        stack = []
        node = root
        while node or stack:
            while node:  # go as far left as possible, remembering the path
                stack.append(node)
                node = node.left
            node = stack.pop()
            result.append(node.val)  # left subtree done: visit the node
            node = node.right  # then its right subtree
        return result
