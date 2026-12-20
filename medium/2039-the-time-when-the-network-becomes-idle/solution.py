from collections import deque
from typing import List


class Solution:
    def networkBecomesIdle(self, edges: List[List[int]], patience: List[int]) -> int:
        n = len(patience)
        graph = [[] for _ in range(n)]
        for u, v in edges:
            graph[u].append(v)
            graph[v].append(u)
        # BFS from the master server gives the shortest distance to every node.
        dist = [-1] * n
        dist[0] = 0
        queue = deque([0])
        while queue:
            u = queue.popleft()
            for v in graph[u]:
                if dist[v] == -1:
                    dist[v] = dist[u] + 1
                    queue.append(v)
        latest = 0
        for i in range(1, n):
            rtt = 2 * dist[i]
            last_send = (rtt - 1) // patience[i] * patience[i]  # last resend before the first reply
            latest = max(latest, last_send + rtt)
        return latest + 1
