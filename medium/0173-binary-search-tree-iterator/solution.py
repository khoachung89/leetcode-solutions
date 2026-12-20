from typing import Optional

from structures import TreeNode


class BSTIterator:
    def __init__(self, root: Optional[TreeNode]):
        # The stack holds the path of nodes whose left side is done but which are not returned yet.
        self.stack = []
        self._push_left(root)

    def _push_left(self, node: Optional[TreeNode]) -> None:
        while node is not None:
            self.stack.append(node)
            node = node.left

    def next(self) -> int:
        node = self.stack.pop()  # the smallest value not returned yet
        self._push_left(node.right)  # its successors come from the right subtree first
        return node.val

    def hasNext(self) -> bool:
        return bool(self.stack)
