from typing import Optional

from structures import TreeNode


class Solution:
    def recoverTree(self, root: Optional[TreeNode]) -> None:
        """Swap back the two misplaced values, in place, with O(1) extra space."""
        first = second = prev = None
        cur = root
        # Morris in-order traversal: a temporary link from each in-order predecessor
        # back to its successor replaces the stack. All links are removed again.
        while cur:
            if cur.left:
                pred = cur.left
                while pred.right and pred.right is not cur:
                    pred = pred.right
                if pred.right is None:
                    pred.right = cur  # thread, then go down the left subtree
                    cur = cur.left
                    continue
                pred.right = None  # left subtree done: remove the thread
            # Visit cur: in-order values should increase.
            if prev and prev.val > cur.val:
                if first is None:
                    first = prev  # the larger value of the first drop
                second = cur  # the smaller value of the last drop
            prev = cur
            cur = cur.right
        first.val, second.val = second.val, first.val
