from collections import deque
from typing import List, Optional

from structures import TreeNode


class Solution:
    def distanceK(self, root: Optional[TreeNode], target: Optional[TreeNode], k: int) -> List[int]:
        # Record every node's parent so the tree can be walked in all three directions.
        parent = {root: None}
        stack = [root]
        while stack:
            node = stack.pop()
            for child in (node.left, node.right):
                if child is not None:
                    parent[child] = node
                    stack.append(child)
        # Breadth-first search from the target, one ring of distance per round.
        seen = {target}
        frontier = deque([target])
        for _ in range(k):
            for _ in range(len(frontier)):
                node = frontier.popleft()
                for nxt in (node.left, node.right, parent[node]):
                    if nxt is not None and nxt not in seen:
                        seen.add(nxt)
                        frontier.append(nxt)
        return [node.val for node in frontier]
