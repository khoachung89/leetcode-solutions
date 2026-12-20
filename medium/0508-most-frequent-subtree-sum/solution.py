from collections import Counter
from typing import List, Optional

from structures import TreeNode


class Solution:
    def findFrequentTreeSum(self, root: Optional[TreeNode]) -> List[int]:
        if root is None:
            return []
        # Pre-order list; walking it backwards visits every child before its parent.
        order = []
        stack = [root]
        while stack:
            node = stack.pop()
            order.append(node)
            if node.left:
                stack.append(node.left)
            if node.right:
                stack.append(node.right)
        subtotal = {}  # node -> sum of its subtree
        counts: Counter = Counter()
        for node in reversed(order):
            s = node.val
            if node.left:
                s += subtotal[node.left]
            if node.right:
                s += subtotal[node.right]
            subtotal[node] = s
            counts[s] += 1
        best = max(counts.values())
        return [s for s, c in counts.items() if c == best]
