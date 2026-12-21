from typing import List


class Solution:
    def shortestDistanceAfterQueries(self, n: int, queries: List[List[int]]) -> List[int]:
        # nxt[i]: the city the current shortest path goes to after i; 0 marks a skipped city.
        nxt = list(range(1, n))
        edges = n - 1
        answer = []
        for u, v in queries:
            if nxt[u] and nxt[u] < v:
                i = nxt[u]
                while i < v:
                    edges -= 1
                    nxt[i], i = 0, nxt[i]
                nxt[u] = v
            answer.append(edges)
        return answer
