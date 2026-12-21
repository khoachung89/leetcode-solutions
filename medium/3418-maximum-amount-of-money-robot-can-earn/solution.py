from typing import List


class Solution:
    def maximumAmount(self, coins: List[List[int]]) -> int:
        m, n = len(coins), len(coins[0])
        NEG = -(10**9)  # unreachable; far below any real amount
        # dp[j][k]: best amount on reaching column j of the current row having neutralised k robbers
        dp = [[NEG] * 3 for _ in range(n)]
        for i in range(m):
            for j in range(n):
                v = coins[i][j]
                if i == 0 and j == 0:
                    prev = [0, NEG, NEG]  # start before the first cell with nothing used
                else:
                    up = dp[j] if i > 0 else [NEG] * 3
                    left = dp[j - 1] if j > 0 else [NEG] * 3
                    prev = [max(up[k], left[k]) for k in range(3)]
                cur = [prev[k] + v for k in range(3)]  # pay or collect the cell
                if v < 0:
                    for k in range(1, 3):
                        cur[k] = max(cur[k], prev[k - 1])  # neutralise this robber
                dp[j] = cur
        return max(dp[n - 1])
