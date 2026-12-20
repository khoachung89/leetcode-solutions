from typing import Optional

from structures import TreeNode


class Solution:
    def searchBST(self, root: Optional[TreeNode], val: int) -> Optional[TreeNode]:
        node = root
        # The BST order tells us which single side can hold val.
        while node is not None and node.val != val:
            node = node.left if val < node.val else node.right
        return node  # the node itself, so its whole subtree comes with it
