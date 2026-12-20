from typing import List, Optional

from structures import TreeNode


class Solution:
    def delNodes(self, root: Optional[TreeNode], to_delete: List[int]) -> List[TreeNode]:
        doomed = set(to_delete)
        forest = []

        def visit(node, parent_gone):
            # Returns the node to hang under the parent: None when this node is deleted.
            if node is None:
                return None
            gone = node.val in doomed
            if parent_gone and not gone:
                forest.append(node)  # its parent vanished (or it is the root): a new tree starts here
            node.left = visit(node.left, gone)
            node.right = visit(node.right, gone)
            return None if gone else node

        visit(root, True)
        return forest
