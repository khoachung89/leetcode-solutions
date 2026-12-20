from typing import Optional

from structures import TreeNode


class Solution:
    def replaceValueInTree(self, root: Optional[TreeNode]) -> Optional[TreeNode]:
        root.val = 0  # the root has no cousins
        level = [root]
        while level:
            # Sum of the whole next level (still the original values).
            next_sum = sum(c.val for node in level for c in (node.left, node.right) if c)
            next_level = []
            for node in level:
                kids = [c for c in (node.left, node.right) if c]
                siblings = sum(c.val for c in kids)
                for c in kids:
                    c.val = next_sum - siblings  # everything on that level except this family
                    next_level.append(c)
            level = next_level
        return root
