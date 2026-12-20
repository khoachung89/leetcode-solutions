from collections import deque
from typing import List


class Solution:
    def loudAndRich(self, richer: List[List[int]], quiet: List[int]) -> List[int]:
        n = len(quiet)
        poorer = [[] for _ in range(n)]  # edge a -> b: a has more money than b
        indegree = [0] * n
        for a, b in richer:
            poorer[a].append(b)
            indegree[b] += 1
        answer = list(range(n))  # quietest person known to be at least as rich
        queue = deque(v for v in range(n) if indegree[v] == 0)
        # Kahn's order: a person is processed only after everyone richer than them
        while queue:
            a = queue.popleft()
            for b in poorer[a]:
                if quiet[answer[a]] < quiet[answer[b]]:
                    answer[b] = answer[a]
                indegree[b] -= 1
                if indegree[b] == 0:
                    queue.append(b)
        return answer
