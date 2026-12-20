from typing import List, Optional

from structures import TreeNode


class Solution:
    def balanceBST(self, root: Optional[TreeNode]) -> Optional[TreeNode]:
        # 1. In-order traversal (iterative) gives the values in sorted order.
        vals: List[int] = []
        stack, cur = [], root
        while stack or cur:
            while cur:
                stack.append(cur)
                cur = cur.left
            cur = stack.pop()
            vals.append(cur.val)
            cur = cur.right

        # 2. Rebuild: the middle value becomes the root, each half a subtree.
        #    The depth is only O(log n), so recursion is fine here.
        def build(lo: int, hi: int) -> Optional[TreeNode]:
            if lo > hi:
                return None
            mid = (lo + hi) // 2
            return TreeNode(vals[mid], build(lo, mid - 1), build(mid + 1, hi))

        return build(0, len(vals) - 1)
