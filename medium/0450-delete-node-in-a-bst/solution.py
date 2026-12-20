from typing import Optional

from structures import TreeNode


class Solution:
    def deleteNode(self, root: Optional[TreeNode], key: int) -> Optional[TreeNode]:
        # 1. Walk down to the node holding key, remembering its parent.
        parent, node = None, root
        while node and node.val != key:
            parent = node
            node = node.left if key < node.val else node.right
        if node is None:
            return root  # key is not in the tree

        # 2. Two children: copy the in-order successor (smallest key on the right) into node,
        #    then unlink the successor, which has no left child.
        if node.left and node.right:
            succ_parent, succ = node, node.right
            while succ.left:
                succ_parent, succ = succ, succ.left
            node.val = succ.val
            if succ_parent is node:
                succ_parent.right = succ.right
            else:
                succ_parent.left = succ.right
            return root

        # 3. At most one child: that child (or None) takes the node's place.
        child = node.left or node.right
        if parent is None:
            return child
        if parent.left is node:
            parent.left = child
        else:
            parent.right = child
        return root
