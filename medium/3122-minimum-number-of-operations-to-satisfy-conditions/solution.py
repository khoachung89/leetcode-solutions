from typing import List


class Solution:
    def minimumOperations(self, grid: List[List[int]]) -> int:
        m, n = len(grid), len(grid[0])
        prev = [0] * 10  # prev[v]: best cost of columns 0..j-1 with column j-1 all equal to v
        for j in range(n):
            count = [0] * 10
            for i in range(m):
                count[grid[i][j]] += 1
            cur = [0] * 10
            for v in range(10):
                best = 0 if j == 0 else min(prev[u] for u in range(10) if u != v)
                cur[v] = best + (m - count[v])
            prev = cur
        return min(prev)
