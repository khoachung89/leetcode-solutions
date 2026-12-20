from typing import Optional

from structures import TreeNode

UNCOVERED, CAMERA, COVERED = 0, 1, 2


class Solution:
    def minCameraCover(self, root: Optional[TreeNode]) -> int:
        # Greedy from the leaves up: put a camera on the parent of an uncovered node.
        # Iterative post-order (deep trees would overflow a recursive version).
        order = []
        stack = [root]
        while stack:
            node = stack.pop()
            order.append(node)
            if node.left:
                stack.append(node.left)
            if node.right:
                stack.append(node.right)

        state = {}  # id(node) -> UNCOVERED / CAMERA / COVERED; missing child counts as COVERED
        cameras = 0
        for node in reversed(order):  # children before parents
            left = state[id(node.left)] if node.left else COVERED
            right = state[id(node.right)] if node.right else COVERED
            if left == UNCOVERED or right == UNCOVERED:
                cameras += 1
                state[id(node)] = CAMERA
            elif left == CAMERA or right == CAMERA:
                state[id(node)] = COVERED
            else:
                state[id(node)] = UNCOVERED  # let the parent cover it
        if state[id(root)] == UNCOVERED:
            cameras += 1
        return cameras
