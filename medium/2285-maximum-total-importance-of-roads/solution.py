from typing import List


class Solution:
    def maximumImportance(self, n: int, roads: List[List[int]]) -> int:
        deg = [0] * n
        for a, b in roads:
            deg[a] += 1
            deg[b] += 1
        deg.sort()
        # the k-th smallest degree gets value k (1-based)
        return sum(d * (k + 1) for k, d in enumerate(deg))
