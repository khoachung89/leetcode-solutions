from typing import Optional

from structures import TreeNode


class Solution:
    def sumEvenGrandparent(self, root: Optional[TreeNode]) -> int:
        # Each entry: a node plus whether its parent and grandparent are even.
        total = 0
        stack = [(root, False, False)]
        while stack:
            node, parent_even, grand_even = stack.pop()
            if node is None:
                continue
            if grand_even:
                total += node.val
            even = node.val % 2 == 0
            stack.append((node.left, even, parent_even))
            stack.append((node.right, even, parent_even))
        return total
