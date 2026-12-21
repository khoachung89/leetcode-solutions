from typing import List


class Solution:
    def minArraySum(self, nums: List[int], k: int, op1: int, op2: int) -> int:
        INF = float("inf")
        # dp[a][b] = smallest sum so far using a halvings and b subtractions
        dp = [[INF] * (op2 + 1) for _ in range(op1 + 1)]
        dp[0][0] = 0
        for x in nums:
            half = (x + 1) // 2
            sub = x - k if x >= k else INF
            both = INF
            if half >= k:
                both = half - k                     # halve, then subtract
            if x >= k:
                both = min(both, (x - k + 1) // 2)  # subtract, then halve
            nd = [[INF] * (op2 + 1) for _ in range(op1 + 1)]
            for a in range(op1 + 1):
                for b in range(op2 + 1):
                    v = dp[a][b]
                    if v == INF:
                        continue
                    nd[a][b] = min(nd[a][b], v + x)
                    if a < op1:
                        nd[a + 1][b] = min(nd[a + 1][b], v + half)
                    if b < op2:
                        nd[a][b + 1] = min(nd[a][b + 1], v + sub)
                    if a < op1 and b < op2:
                        nd[a + 1][b + 1] = min(nd[a + 1][b + 1], v + both)
            dp = nd
        return min(min(row) for row in dp)
