from typing import Optional

from structures import TreeNode


class FindElements:
    def __init__(self, root: Optional[TreeNode]):
        # Rebuild the values top-down (root 0, left 2x + 1, right 2x + 2) and remember them all.
        self.seen = set()
        stack = [(root, 0)] if root else []
        while stack:
            node, val = stack.pop()
            node.val = val
            self.seen.add(val)
            if node.left:
                stack.append((node.left, 2 * val + 1))
            if node.right:
                stack.append((node.right, 2 * val + 2))

    def find(self, target: int) -> bool:
        return target in self.seen
