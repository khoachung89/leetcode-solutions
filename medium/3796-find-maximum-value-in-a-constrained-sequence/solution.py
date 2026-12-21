from typing import List


class Solution:
    def findMaxVal(self, n: int, restrictions: List[List[int]], diff: List[int]) -> int:
        INF = float("inf")
        cap = [INF] * n  # cap[i]: an upper bound that every valid sequence respects at i
        cap[0] = 0
        for idx, max_val in restrictions:
            cap[idx] = min(cap[idx], max_val)
        # a value can rise at most diff[i] per step, from either side
        for i in range(n - 1):
            cap[i + 1] = min(cap[i + 1], cap[i] + diff[i])
        for i in range(n - 2, -1, -1):
            cap[i] = min(cap[i], cap[i + 1] + diff[i])
        # the caps themselves form a valid sequence, so the largest cap is reachable
        return max(cap)
