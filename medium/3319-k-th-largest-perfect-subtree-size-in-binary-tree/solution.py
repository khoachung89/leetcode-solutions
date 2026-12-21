from typing import List, Optional

from structures import TreeNode


class Solution:
    def kthLargestPerfectSubtree(self, root: Optional[TreeNode], k: int) -> int:
        sizes: List[int] = []
        height = {None: 0}  # perfect height of a subtree, or -1 if not perfect
        # Iterative post-order: children are finished before their parent.
        stack = [(root, False)]
        while stack:
            node, done = stack.pop()
            if node is None:
                continue
            if not done:
                stack.append((node, True))
                stack.append((node.left, False))
                stack.append((node.right, False))
                continue
            hl, hr = height[node.left], height[node.right]
            if hl >= 0 and hl == hr:
                height[node] = hl + 1
                sizes.append((1 << (hl + 1)) - 1)
            else:
                height[node] = -1
        sizes.sort(reverse=True)
        return sizes[k - 1] if k <= len(sizes) else -1
