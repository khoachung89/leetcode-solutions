from typing import List


class Solution:
    def minCost(self, houses: List[int], cost: List[List[int]], m: int, n: int, target: int) -> int:
        INF = float("inf")
        # dp[c][t]: cheapest way to handle the houses so far, the last one colour c, forming t neighbourhoods.
        dp = [[INF] * (target + 1) for _ in range(n)]
        for c in range(n):
            if houses[0] == 0:
                dp[c][1] = cost[0][c]
            elif houses[0] == c + 1:
                dp[c][1] = 0
        for i in range(1, m):
            # For each t, the best and second-best colour of the previous house,
            # so "best previous state with a different colour" costs O(1).
            best1 = [INF] * (target + 1)
            best1c = [-1] * (target + 1)
            best2 = [INF] * (target + 1)
            for c in range(n):
                for t in range(1, target + 1):
                    v = dp[c][t]
                    if v < best1[t]:
                        best2[t] = best1[t]
                        best1[t], best1c[t] = v, c
                    elif v < best2[t]:
                        best2[t] = v
            nxt = [[INF] * (target + 1) for _ in range(n)]
            for c in range(n):
                if houses[i] != 0 and houses[i] != c + 1:
                    continue
                paint = cost[i][c] if houses[i] == 0 else 0
                for t in range(1, target + 1):
                    same = dp[c][t]
                    diff = best2[t - 1] if best1c[t - 1] == c else best1[t - 1]
                    prev = min(same, diff)
                    if prev < INF:
                        nxt[c][t] = prev + paint
            dp = nxt
        ans = min(dp[c][target] for c in range(n))
        return -1 if ans == INF else int(ans)
