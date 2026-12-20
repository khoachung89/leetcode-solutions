from typing import Optional

from structures import TreeNode


class Solution:
    def insertIntoMaxTree(self, root: Optional[TreeNode], val: int) -> Optional[TreeNode]:
        # val is appended at the end of the array, so it can only land on the right spine.
        if root is None or val > root.val:
            return TreeNode(val, root)  # new maximum: the whole old tree becomes its left part
        cur = root
        while cur.right and cur.right.val > val:
            cur = cur.right
        cur.right = TreeNode(val, cur.right)  # the smaller tail hangs to the left of val
        return root
