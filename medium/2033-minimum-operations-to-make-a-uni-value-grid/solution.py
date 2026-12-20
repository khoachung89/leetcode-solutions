from typing import List


class Solution:
    def minOperations(self, grid: List[List[int]], x: int) -> int:
        vals = sorted(v for row in grid for v in row)
        r = vals[0] % x
        if any(v % x != r for v in vals):
            return -1  # some cell can never reach the others
        median = vals[len(vals) // 2]
        return sum(abs(v - median) for v in vals) // x
