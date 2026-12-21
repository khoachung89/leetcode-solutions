from typing import List


class Solution:
    def countIslands(self, grid: List[List[int]], k: int) -> int:
        m, n = len(grid), len(grid[0])
        seen = [[False] * n for _ in range(m)]
        count = 0
        for sr in range(m):
            for sc in range(n):
                if grid[sr][sc] == 0 or seen[sr][sc]:
                    continue
                # iterative DFS over one island, summing modulo k
                seen[sr][sc] = True
                stack = [(sr, sc)]
                total = 0
                while stack:
                    r, c = stack.pop()
                    total = (total + grid[r][c]) % k
                    for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                        if 0 <= nr < m and 0 <= nc < n and grid[nr][nc] > 0 and not seen[nr][nc]:
                            seen[nr][nc] = True
                            stack.append((nr, nc))
                if total == 0:
                    count += 1
        return count
