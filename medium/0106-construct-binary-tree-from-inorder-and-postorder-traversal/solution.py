from typing import List, Optional

from structures import TreeNode


class Solution:
    def buildTree(self, inorder: List[int], postorder: List[int]) -> Optional[TreeNode]:
        pos = {v: i for i, v in enumerate(inorder)}  # value -> index in inorder
        dummy = TreeNode()  # the real root becomes dummy.left
        # Each task: build the subtree whose inorder starts at q and postorder starts at p,
        # with `size` nodes, and hang it on `parent` (left or right side).
        stack = [(0, 0, len(inorder), dummy, True)]
        while stack:
            q, p, size, parent, is_left = stack.pop()
            if size == 0:
                continue
            node = TreeNode(postorder[p + size - 1])  # last in postorder = root of this range
            if is_left:
                parent.left = node
            else:
                parent.right = node
            k = pos[node.val] - q  # nodes left of the root in inorder = left subtree size
            stack.append((q, p, k, node, True))
            stack.append((q + k + 1, p + k, size - 1 - k, node, False))
        return dummy.left
