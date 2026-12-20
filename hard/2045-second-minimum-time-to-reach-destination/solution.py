from collections import deque
from typing import List


class Solution:
    def secondMinimum(self, n: int, edges: List[List[int]], time: int, change: int) -> int:
        graph = [[] for _ in range(n + 1)]
        for u, v in edges:
            graph[u].append(v)
            graph[v].append(u)

        # Every edge costs the same, so the second fastest trip is the one with the
        # second smallest number of edges. BFS keeps the two smallest distinct counts.
        inf = float("inf")
        first = [inf] * (n + 1)
        second = [inf] * (n + 1)
        first[1] = 0
        queue = deque([(1, 0)])
        while queue:
            node, steps = queue.popleft()
            nxt = steps + 1
            for v in graph[node]:
                if nxt < first[v]:
                    first[v] = nxt
                    queue.append((v, nxt))
                elif first[v] < nxt < second[v]:
                    second[v] = nxt
                    queue.append((v, nxt))

        # Replay the trip: wait for green whenever we stand at a red light.
        t = 0
        for _ in range(second[n]):
            if (t // change) % 2 == 1:
                t = (t // change + 1) * change
            t += time
        return t
