from typing import List


class Solution:
    def closestMeetingNode(self, edges: List[int], node1: int, node2: int) -> int:
        n = len(edges)

        def distances(start: int) -> List[int]:
            # Walk the single path out of start; stop at a dead end or a repeat.
            dist = [-1] * n
            d, u = 0, start
            while u != -1 and dist[u] == -1:
                dist[u] = d
                d += 1
                u = edges[u]
            return dist

        d1, d2 = distances(node1), distances(node2)
        best, answer = n + 1, -1
        for i in range(n):  # increasing i, so ties keep the smallest index
            if d1[i] != -1 and d2[i] != -1:
                worst = max(d1[i], d2[i])
                if worst < best:
                    best, answer = worst, i
        return answer
