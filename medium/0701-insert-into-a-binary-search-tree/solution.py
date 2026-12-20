from typing import Optional

from structures import TreeNode


class Solution:
    def insertIntoBST(self, root: Optional[TreeNode], val: int) -> Optional[TreeNode]:
        new_node = TreeNode(val)
        if root is None:
            return new_node
        node = root
        while True:
            if val < node.val:
                if node.left is None:
                    node.left = new_node  # empty spot found: hang the new leaf here
                    return root
                node = node.left
            else:
                if node.right is None:
                    node.right = new_node
                    return root
                node = node.right
