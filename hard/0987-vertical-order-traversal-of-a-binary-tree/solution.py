from typing import List, Optional

from structures import TreeNode


class Solution:
    def verticalTraversal(self, root: Optional[TreeNode]) -> List[List[int]]:
        # Collect (column, row, value) for every node, then one sort puts them in output order.
        entries = []
        stack = [(root, 0, 0)] if root else []
        while stack:
            node, row, col = stack.pop()
            entries.append((col, row, node.val))
            if node.left:
                stack.append((node.left, row + 1, col - 1))
            if node.right:
                stack.append((node.right, row + 1, col + 1))
        entries.sort()
        result: List[List[int]] = []
        prev_col = None
        for col, _, val in entries:
            if col != prev_col:  # a new column starts a new group
                result.append([])
                prev_col = col
            result[-1].append(val)
        return result
