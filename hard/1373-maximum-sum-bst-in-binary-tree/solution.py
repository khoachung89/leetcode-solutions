from typing import Optional

from structures import TreeNode


class Solution:
    def maxSumBST(self, root: Optional[TreeNode]) -> int:
        INF = float("inf")
        # info[node] = (is_bst, min, max, sum) of the subtree rooted at node.
        # An empty subtree is a BST with min = +inf and max = -inf, so any parent fits.
        info = {None: (True, INF, -INF, 0)}
        best = 0  # the empty tree counts, so the answer is never negative
        stack = [(root, False)]
        while stack:
            node, children_done = stack.pop()
            if node is None:
                continue
            if not children_done:
                # Post-order without recursion: revisit the node after both children.
                stack.append((node, True))
                stack.append((node.right, False))
                stack.append((node.left, False))
                continue
            lb, lmin, lmax, lsum = info[node.left]
            rb, rmin, rmax, rsum = info[node.right]
            if lb and rb and lmax < node.val < rmin:
                s = lsum + node.val + rsum
                best = max(best, s)
                info[node] = (True, min(lmin, node.val), max(rmax, node.val), s)
            else:
                info[node] = (False, 0, 0, 0)
        return best
