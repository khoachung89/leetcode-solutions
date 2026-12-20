from typing import Optional

from structures import TreeNode


class Solution:
    def maxProduct(self, root: Optional[TreeNode]) -> int:
        MOD = 10**9 + 7
        # Preorder with an explicit stack; reversed, it lists children before parents.
        order = []
        stack = [root]
        while stack:
            node = stack.pop()
            order.append(node)
            if node.left:
                stack.append(node.left)
            if node.right:
                stack.append(node.right)
        sums = {}
        for node in reversed(order):
            s = node.val
            if node.left:
                s += sums[id(node.left)]
            if node.right:
                s += sums[id(node.right)]
            sums[id(node)] = s
        total = sums[id(root)]
        # The product s * (total - s) is largest for the subtree sum closest to total / 2.
        best = 0
        for node in order:
            if node is root:
                continue
            s = sums[id(node)]
            best = max(best, s * (total - s))
        return best % MOD
