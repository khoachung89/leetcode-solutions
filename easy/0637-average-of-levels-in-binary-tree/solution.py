from typing import List, Optional

from structures import TreeNode


class Solution:
    def averageOfLevels(self, root: Optional[TreeNode]) -> List[float]:
        res = []
        level = [root] if root else []
        while level:
            res.append(sum(node.val for node in level) / len(level))
            nxt = []
            for node in level:
                if node.left:
                    nxt.append(node.left)
                if node.right:
                    nxt.append(node.right)
            level = nxt  # move down one level
        return res
