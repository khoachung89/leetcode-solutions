from typing import List


class Solution:
    def elevatorRequests(self, n: int, start: int, requests: List[List[int]]) -> int:
        k = len(requests)
        arrive = [a for a, _ in requests]
        floor = [f for _, f in requests]
        INF = float("inf")
        full = (1 << k) - 1
        # dp[mask][i]: earliest time to have fulfilled the requests in mask, the last one being i
        # (so the elevator stands on floor[i]). Arriving earlier is never worse: it can wait.
        dp = [[INF] * k for _ in range(1 << k)]
        for i in range(k):
            dp[1 << i][i] = max(abs(start - floor[i]), arrive[i])
        for mask in range(1, full + 1):
            row = dp[mask]
            for i in range(k):
                t = row[i]
                if t == INF:
                    continue
                fi = floor[i]
                for j in range(k):
                    if mask >> j & 1:
                        continue
                    nt = t + abs(fi - floor[j])
                    if nt < arrive[j]:
                        nt = arrive[j]
                    nxt = dp[mask | 1 << j]
                    if nt < nxt[j]:
                        nxt[j] = nt
        return min(dp[full])
