from typing import List, Optional

from structures import TreeNode


class Solution:
    def binaryTreePaths(self, root: Optional[TreeNode]) -> List[str]:
        result = []
        if root is None:
            return result
        # Each entry: a node and the path text from the root down to it.
        stack = [(root, str(root.val))]
        while stack:
            node, path = stack.pop()
            if node.left is None and node.right is None:
                result.append(path)  # reached a leaf: the path is complete
                continue
            if node.right:
                stack.append((node.right, path + "->" + str(node.right.val)))
            if node.left:
                stack.append((node.left, path + "->" + str(node.left.val)))
        return result
