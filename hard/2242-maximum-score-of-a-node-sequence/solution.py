from typing import List


class Solution:
    def maximumScore(self, scores: List[int], edges: List[List[int]]) -> int:
        n = len(scores)
        # For every node keep only its 3 best-scoring neighbours.
        top = [[] for _ in range(n)]
        for a, b in edges:
            top[a].append(b)
            top[b].append(a)
        for v in range(n):
            top[v].sort(key=lambda u: -scores[u])
            del top[v][3:]

        best = -1
        # The edge (a, b) is the middle of the sequence x - a - b - y.
        for a, b in edges:
            for x in top[a]:
                if x == b:
                    continue
                for y in top[b]:
                    if y == a or y == x:
                        continue
                    best = max(best, scores[x] + scores[a] + scores[b] + scores[y])
        return best
