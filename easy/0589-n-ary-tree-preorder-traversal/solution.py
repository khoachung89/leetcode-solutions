from typing import List, Optional

from structures import NaryNode  # LeetCode calls this class Node


class Solution:
    def preorder(self, root: Optional[NaryNode]) -> List[int]:
        result: List[int] = []
        stack = [root] if root else []
        while stack:
            node = stack.pop()
            result.append(node.val)
            # Push the children right to left so the leftmost child is popped (visited) first.
            stack.extend(reversed(node.children or []))
        return result
