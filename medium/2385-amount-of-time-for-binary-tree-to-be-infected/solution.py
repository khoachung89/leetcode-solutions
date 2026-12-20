from collections import deque
from typing import Optional

from structures import TreeNode


class Solution:
    def amountOfTime(self, root: Optional[TreeNode], start: int) -> int:
        # Record each node's parent so the tree can be walked like an undirected graph.
        parent = {root: None}
        start_node = None
        stack = [root]
        while stack:
            node = stack.pop()
            if node.val == start:
                start_node = node
            for child in (node.left, node.right):
                if child:
                    parent[child] = node
                    stack.append(child)
        # BFS from the start node; each level is one minute.
        seen = {start_node}
        queue = deque([start_node])
        minutes = -1
        while queue:
            minutes += 1
            for _ in range(len(queue)):
                node = queue.popleft()
                for nxt in (node.left, node.right, parent[node]):
                    if nxt and nxt not in seen:
                        seen.add(nxt)
                        queue.append(nxt)
        return minutes
