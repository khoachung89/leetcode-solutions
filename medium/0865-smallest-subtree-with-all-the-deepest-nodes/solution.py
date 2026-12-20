from typing import Optional, Tuple

from structures import TreeNode


class Solution:
    def subtreeWithAllDeepest(self, root: Optional[TreeNode]) -> Optional[TreeNode]:
        # For each subtree return (height, smallest subtree holding all of its deepest nodes).
        def dfs(node: Optional[TreeNode]) -> Tuple[int, Optional[TreeNode]]:
            if node is None:
                return 0, None
            lh, lsub = dfs(node.left)
            rh, rsub = dfs(node.right)
            if lh > rh:
                return lh + 1, lsub  # every deepest node is on the left
            if rh > lh:
                return rh + 1, rsub
            return lh + 1, node  # deepest nodes on both sides: this node joins them

        return dfs(root)[1]
