from typing import List


class Solution:
    def maximalNetworkRank(self, n: int, roads: List[List[int]]) -> int:
        degree = [0] * n
        connected = [[False] * n for _ in range(n)]
        for a, b in roads:
            degree[a] += 1
            degree[b] += 1
            connected[a][b] = connected[b][a] = True
        best = 0
        for i in range(n):
            for j in range(i + 1, n):
                # A road between i and j is counted in both degrees but is only one road.
                best = max(best, degree[i] + degree[j] - (1 if connected[i][j] else 0))
        return best
