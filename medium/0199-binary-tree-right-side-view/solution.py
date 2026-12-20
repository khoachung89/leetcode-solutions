from typing import List, Optional

from structures import TreeNode


class Solution:
    def rightSideView(self, root: Optional[TreeNode]) -> List[int]:
        result = []
        level = [root] if root else []
        while level:
            result.append(level[-1].val)  # last node of the level is the one seen from the right
            nxt = []
            for node in level:
                if node.left:
                    nxt.append(node.left)
                if node.right:
                    nxt.append(node.right)
            level = nxt
        return result
