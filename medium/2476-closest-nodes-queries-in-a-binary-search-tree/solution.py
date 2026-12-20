from bisect import bisect_left
from typing import List, Optional

from structures import TreeNode


class Solution:
    def closestNodes(self, root: Optional[TreeNode], queries: List[int]) -> List[List[int]]:
        # In-order traversal of a BST gives its values in sorted order.
        vals = []
        stack = []
        node = root
        while stack or node:
            while node:
                stack.append(node)
                node = node.left
            node = stack.pop()
            vals.append(node.val)
            node = node.right

        n = len(vals)
        result = []
        for q in queries:
            i = bisect_left(vals, q)  # first index with vals[i] >= q
            if i < n and vals[i] == q:
                result.append([q, q])
                continue
            lo = vals[i - 1] if i > 0 else -1
            hi = vals[i] if i < n else -1
            result.append([lo, hi])
        return result
