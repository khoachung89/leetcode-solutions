from typing import Optional

from structures import TreeNode


class Solution:
    def checkTree(self, root: Optional[TreeNode]) -> bool:
        # The tree always has exactly a root and its two children.
        return root.val == root.left.val + root.right.val
