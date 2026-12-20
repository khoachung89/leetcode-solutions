from typing import Optional

from structures import TreeNode


class Solution:
    def lcaDeepestLeaves(self, root: Optional[TreeNode]) -> Optional[TreeNode]:
        # For each node, info[node] = (height of its subtree, LCA of its deepest leaves).
        # Post-order with an explicit stack so deep chains do not hit the recursion limit.
        info = {None: (0, None)}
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
            lh, lnode = info[node.left]
            rh, rnode = info[node.right]
            if lh > rh:
                info[node] = (lh + 1, lnode)  # deepest leaves all on the left
            elif rh > lh:
                info[node] = (rh + 1, rnode)  # deepest leaves all on the right
            else:
                info[node] = (lh + 1, node)  # both sides equally deep: this node joins them
        return info[root][1]
