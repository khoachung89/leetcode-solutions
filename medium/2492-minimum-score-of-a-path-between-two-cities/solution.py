from typing import List


class Solution:
    def minScore(self, n: int, roads: List[List[int]]) -> int:
        parent = list(range(n + 1))

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x

        for a, b, _ in roads:
            parent[find(a)] = find(b)
        root = find(1)
        best = float("inf")
        for a, _, d in roads:
            if find(a) == root and d < best:
                best = d
        return best
