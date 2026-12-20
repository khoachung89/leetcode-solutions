from typing import List, Optional

from structures import TreeNode


class Solution:
    def postorderTraversal(self, root: Optional[TreeNode]) -> List[int]:
        result = []
        stack = []
        node, last_visited = root, None
        while node or stack:
            while node:
                # walk down the left spine, remembering the path
                stack.append(node)
                node = node.left
            top = stack[-1]
            if top.right and top.right is not last_visited:
                node = top.right  # right subtree not done yet: go there first
            else:
                result.append(top.val)  # both subtrees done: visit the node
                last_visited = stack.pop()
        return result
