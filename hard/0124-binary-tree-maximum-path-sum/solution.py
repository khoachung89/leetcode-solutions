from typing import Optional

from structures import TreeNode


class Solution:
    def maxPathSum(self, root: Optional[TreeNode]) -> int:
        # Collect nodes so that every child comes before its parent (reversed pre-order).
        order, stack = [], [root]
        while stack:
            node = stack.pop()
            order.append(node)
            if node.left:
                stack.append(node.left)
            if node.right:
                stack.append(node.right)

        gain = {}  # node -> best sum of a downward path starting at that node
        best = root.val
        for node in reversed(order):
            left = max(gain.get(node.left, 0), 0)  # drop a branch that only hurts
            right = max(gain.get(node.right, 0), 0)
            best = max(best, node.val + left + right)  # path that bends at this node
            gain[node] = node.val + max(left, right)  # parent may extend only one side
        return best
