from typing import Optional

from structures import TreeNode


class Solution:
    def diameterOfBinaryTree(self, root: Optional[TreeNode]) -> int:
        # Iterative post-order: depth[node] = edges on the longest downward path + 1.
        depth = {None: 0}
        best = 0
        stack = [(root, False)] if root else []
        while stack:
            node, children_done = stack.pop()
            if children_done:
                left, right = depth[node.left], depth[node.right]
                best = max(best, left + right)  # longest path bending at this node
                depth[node] = 1 + max(left, right)
            else:
                stack.append((node, True))
                if node.left:
                    stack.append((node.left, False))
                if node.right:
                    stack.append((node.right, False))
        return best
