from typing import List, Optional

from structures import TreeNode


class Solution:
    def findMode(self, root: Optional[TreeNode]) -> List[int]:
        # In-order traversal of a BST visits values in sorted order, so equal values
        # come in runs. Track the current run length and the best run length seen.
        modes: List[int] = []
        best = 0
        prev = None
        run = 0
        stack = []
        node = root
        while stack or node:
            while node:
                stack.append(node)
                node = node.left
            node = stack.pop()
            run = run + 1 if node.val == prev else 1
            prev = node.val
            if run > best:
                best = run
                modes = [node.val]
            elif run == best:
                modes.append(node.val)
            node = node.right
        return modes
