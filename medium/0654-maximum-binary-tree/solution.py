from typing import List, Optional

from structures import TreeNode


class Solution:
    def constructMaximumBinaryTree(self, nums: List[int]) -> Optional[TreeNode]:
        # Monotonic stack of nodes with decreasing values (the current right spine).
        stack = []
        for x in nums:
            node = TreeNode(x)
            last = None
            # Smaller nodes on the spine end up in the new node's left subtree.
            while stack and stack[-1].val < x:
                last = stack.pop()
            node.left = last
            if stack:
                stack[-1].right = node  # the new node hangs right of the first bigger one
            stack.append(node)
        return stack[0] if stack else None
