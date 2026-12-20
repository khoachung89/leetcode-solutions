from typing import Optional

from structures import TreeNode


class Solution:
    def rob(self, root: Optional[TreeNode]) -> int:
        # For every node keep two numbers:
        #   take[node] = best total in its subtree when the node itself is robbed
        #   skip[node] = best total in its subtree when the node is left alone
        # Children must be finished before their parent, so walk nodes in reverse pre-order.
        if root is None:
            return 0
        order, stack = [], [root]
        while stack:
            node = stack.pop()
            order.append(node)
            if node.left:
                stack.append(node.left)
            if node.right:
                stack.append(node.right)
        best = {None: (0, 0)}  # node -> (take, skip)
        for node in reversed(order):
            lt, ls = best[node.left]
            rt, rs = best[node.right]
            take = node.val + ls + rs  # children must be skipped
            skip = max(lt, ls) + max(rt, rs)  # each child free to choose
            best[node] = (take, skip)
        return max(best[root])
