from typing import List, Optional

from structures import NaryNode  # LeetCode calls this class Node


class Solution:
    def postorder(self, root: Optional[NaryNode]) -> List[int]:
        # Build "node, then children right to left" (a mirrored preorder) and reverse it:
        # that is exactly "children left to right, then node", the postorder.
        result: List[int] = []
        stack = [root] if root else []
        while stack:
            node = stack.pop()
            result.append(node.val)
            stack.extend(node.children or [])  # the rightmost child is popped first
        result.reverse()
        return result
