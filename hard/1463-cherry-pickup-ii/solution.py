from typing import List


class Solution:
    def cherryPickup(self, grid: List[List[int]]) -> int:
        rows, cols = len(grid), len(grid[0])
        neg = float("-inf")
        # dp[a][b]: best total so far with robot 1 in column a and robot 2 in column b.
        dp = [[neg] * cols for _ in range(cols)]
        dp[0][cols - 1] = grid[0][0] + (grid[0][cols - 1] if cols > 1 else 0)
        for r in range(1, rows):
            nxt = [[neg] * cols for _ in range(cols)]
            for a in range(cols):
                for b in range(cols):
                    best = neg
                    for pa in (a - 1, a, a + 1):
                        if 0 <= pa < cols:
                            for pb in (b - 1, b, b + 1):
                                if 0 <= pb < cols and dp[pa][pb] > best:
                                    best = dp[pa][pb]
                    if best == neg:
                        continue
                    gain = grid[r][a] + (grid[r][b] if a != b else 0)
                    nxt[a][b] = best + gain
            dp = nxt
        return int(max(max(row) for row in dp))
