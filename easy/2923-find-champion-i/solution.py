from typing import List


class Solution:
    def findChampion(self, grid: List[List[int]]) -> int:
        # Elimination: keep a candidate; whoever beats it takes its place.
        cand = 0
        for i in range(1, len(grid)):
            if grid[i][cand] == 1:
                cand = i
        return cand
