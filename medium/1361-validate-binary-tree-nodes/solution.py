from collections import deque
from typing import List


class Solution:
    def validateBinaryTreeNodes(self, n: int, leftChild: List[int], rightChild: List[int]) -> bool:
        # 1) Every node has at most one parent, and exactly one node has none (the root).
        indegree = [0] * n
        for child in leftChild + rightChild:
            if child != -1:
                indegree[child] += 1
                if indegree[child] > 1:
                    return False
        roots = [v for v in range(n) if indegree[v] == 0]
        if len(roots) != 1:
            return False
        # 2) Everything must hang off that root (rules out a separate cycle).
        seen = 1
        queue = deque([roots[0]])
        while queue:
            v = queue.popleft()
            for child in (leftChild[v], rightChild[v]):
                if child != -1:
                    seen += 1
                    queue.append(child)
        return seen == n
