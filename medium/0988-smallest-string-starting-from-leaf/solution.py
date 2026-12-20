from typing import Optional

from structures import TreeNode


class Solution:
    def smallestFromLeaf(self, root: Optional[TreeNode]) -> str:
        # Each stack entry carries the string read from that node up to the root.
        best = None
        stack = [(root, chr(97 + root.val))] if root else []
        while stack:
            node, s = stack.pop()
            if not node.left and not node.right:
                if best is None or s < best:  # compare whole leaf-to-root strings
                    best = s
                continue
            for child in (node.left, node.right):
                if child:
                    stack.append((child, chr(97 + child.val) + s))
        return best or ""
