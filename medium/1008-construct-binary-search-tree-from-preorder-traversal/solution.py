from typing import List, Optional

from structures import TreeNode


class Solution:
    def bstFromPreorder(self, preorder: List[int]) -> Optional[TreeNode]:
        if not preorder:
            return None
        root = TreeNode(preorder[0])
        # Stack holds the path of nodes that may still receive a right child,
        # values decreasing from bottom to top.
        stack = [root]
        for v in preorder[1:]:
            node = TreeNode(v)
            parent = stack[-1]
            # Pop every node smaller than v: the last one popped is v's parent (v goes right).
            while stack and stack[-1].val < v:
                parent = stack.pop()
            if parent.val < v:
                parent.right = node
            else:
                parent.left = node
            stack.append(node)
        return root
