from typing import Optional

from structures import TreeNode


class Solution:
    def isBalanced(self, root: Optional[TreeNode]) -> bool:
        height = {None: 0}  # node -> height of its subtree
        # Post-order with an explicit stack: a node is finished only after both children.
        stack = [(root, False)]
        while stack:
            node, children_done = stack.pop()
            if node is None:
                continue
            if children_done:
                left, right = height[node.left], height[node.right]
                if abs(left - right) > 1:
                    return False  # stop at the first unbalanced node
                height[node] = 1 + max(left, right)
            else:
                stack.append((node, True))
                stack.append((node.left, False))
                stack.append((node.right, False))
        return True
