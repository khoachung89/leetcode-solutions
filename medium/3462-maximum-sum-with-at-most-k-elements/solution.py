from typing import List


class Solution:
    def maxSum(self, grid: List[List[int]], limits: List[int], k: int) -> int:
        pool = []
        for row, limit in zip(grid, limits):
            pool.extend(sorted(row, reverse=True)[:limit])
        pool.sort(reverse=True)
        return sum(pool[:k])
