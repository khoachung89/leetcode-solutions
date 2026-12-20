from collections import defaultdict
from typing import Optional

from structures import TreeNode


class Solution:
    def pathSum(self, root: Optional[TreeNode], targetSum: int) -> int:
        seen = defaultdict(int)  # prefix sum on the current root-to-node path -> how many times
        seen[0] = 1  # the empty prefix, so paths that start at the root count
        result = 0
        # iterative DFS: (node, prefix sum above it, entering?)
        stack = [(root, 0, True)]
        while stack:
            node, above, entering = stack.pop()
            if node is None:
                continue
            total = above + node.val
            if entering:
                # paths ending here = earlier prefixes equal to total - targetSum
                result += seen[total - targetSum]
                seen[total] += 1
                stack.append((node, above, False))  # undo after the children
                stack.append((node.right, total, True))
                stack.append((node.left, total, True))
            else:
                seen[total] -= 1
        return result
