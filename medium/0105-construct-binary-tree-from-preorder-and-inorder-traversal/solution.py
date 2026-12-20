from typing import List, Optional

from structures import TreeNode


class Solution:
    def buildTree(self, preorder: List[int], inorder: List[int]) -> Optional[TreeNode]:
        pos = {v: i for i, v in enumerate(inorder)}  # value -> index in inorder
        dummy = TreeNode()  # the real root becomes dummy.left
        # Each task: build the subtree whose preorder starts at p and inorder starts at q,
        # with `size` nodes, and hang it on `parent` (left or right side).
        stack = [(0, 0, len(preorder), dummy, True)]
        while stack:
            p, q, size, parent, is_left = stack.pop()
            if size == 0:
                continue
            node = TreeNode(preorder[p])  # first in preorder = root of this range
            if is_left:
                parent.left = node
            else:
                parent.right = node
            k = pos[node.val] - q  # nodes left of the root in inorder = left subtree size
            stack.append((p + 1, q, k, node, True))
            stack.append((p + 1 + k, q + k + 1, size - 1 - k, node, False))
        return dummy.left
