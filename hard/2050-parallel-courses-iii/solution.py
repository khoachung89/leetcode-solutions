from collections import deque
from typing import List


class Solution:
    def minimumTime(self, n: int, relations: List[List[int]], time: List[int]) -> int:
        graph = [[] for _ in range(n)]
        indegree = [0] * n
        for prev, nxt in relations:
            graph[prev - 1].append(nxt - 1)
            indegree[nxt - 1] += 1

        # start[v]: earliest moment course v can begin (all prerequisites finished)
        start = [0] * n
        queue = deque(v for v in range(n) if indegree[v] == 0)
        answer = 0
        while queue:
            v = queue.popleft()
            finish = start[v] + time[v]
            answer = max(answer, finish)
            for w in graph[v]:
                start[w] = max(start[w], finish)
                indegree[w] -= 1
                if indegree[w] == 0:
                    queue.append(w)
        return answer
