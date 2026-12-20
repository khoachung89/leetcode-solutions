from typing import Optional

from structures import TreeNode


class Solution:
    def isEvenOddTree(self, root: Optional[TreeNode]) -> bool:
        level = [root] if root else []
        depth = 0
        while level:
            even = depth % 2 == 0
            prev = None
            nxt = []
            for node in level:
                v = node.val
                # Even depth: odd values, strictly increasing. Odd depth: even values, strictly decreasing.
                if even:
                    if v % 2 == 0 or (prev is not None and v <= prev):
                        return False
                else:
                    if v % 2 == 1 or (prev is not None and v >= prev):
                        return False
                prev = v
                if node.left:
                    nxt.append(node.left)
                if node.right:
                    nxt.append(node.right)
            level = nxt
            depth += 1
        return True
