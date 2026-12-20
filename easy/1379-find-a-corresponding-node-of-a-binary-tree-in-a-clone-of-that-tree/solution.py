from typing import Optional

from structures import TreeNode


class Solution:
    def getTargetCopy(self, original: TreeNode, cloned: TreeNode, target: TreeNode) -> Optional[TreeNode]:
        # Walk both trees in lockstep; when the original side is target itself (by identity),
        # the cloned side is the answer. Identity, not value, so repeated values are safe.
        stack = [(original, cloned)]
        while stack:
            a, b = stack.pop()
            if a is None:
                continue
            if a is target:
                return b
            stack.append((a.right, b.right))
            stack.append((a.left, b.left))
        return None
