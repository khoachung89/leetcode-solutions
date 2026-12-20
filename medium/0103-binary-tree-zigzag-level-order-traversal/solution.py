from typing import List, Optional

from structures import TreeNode


class Solution:
    def zigzagLevelOrder(self, root: Optional[TreeNode]) -> List[List[int]]:
        result = []
        level = [root] if root else []
        left_to_right = True
        while level:
            values = [node.val for node in level]  # always collected left to right
            if not left_to_right:
                values.reverse()  # only the output is flipped, never the traversal
            result.append(values)
            left_to_right = not left_to_right
            nxt = []
            for node in level:
                if node.left:
                    nxt.append(node.left)
                if node.right:
                    nxt.append(node.right)
            level = nxt
        return result
