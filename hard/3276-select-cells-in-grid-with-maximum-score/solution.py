from typing import List


class Solution:
    def maxScore(self, grid: List[List[int]]) -> int:
        rows = len(grid)
        # for each value, the bitmask of rows that contain it
        rows_of = {}
        for r, row in enumerate(grid):
            for v in row:
                rows_of[v] = rows_of.get(v, 0) | (1 << r)

        full = 1 << rows
        NEG = -1
        dp = [NEG] * full  # dp[mask] = best sum using exactly the rows in mask
        dp[0] = 0
        for v, mask_v in rows_of.items():
            new = dp[:]  # skipping value v is always allowed
            for mask in range(full):
                if dp[mask] < 0:
                    continue
                free = mask_v & ~mask
                while free:
                    bit = free & -free
                    free ^= bit
                    cand = dp[mask] + v
                    if cand > new[mask | bit]:
                        new[mask | bit] = cand
            dp = new
        return max(dp)
