from typing import List


class Solution:
    def minNumberOfSemesters(self, n: int, relations: List[List[int]], k: int) -> int:
        prereq = [0] * n  # bitmask of courses that must come before course i
        for a, b in relations:
            prereq[b - 1] |= 1 << (a - 1)
        full = (1 << n) - 1
        INF = n + 1
        dp = [INF] * (1 << n)  # dp[mask] = fewest semesters to finish exactly `mask`
        dp[0] = 0
        for mask in range(1 << n):
            if dp[mask] == INF:
                continue
            avail = 0
            for i in range(n):
                if not (mask >> i) & 1 and (prereq[i] & mask) == prereq[i]:
                    avail |= 1 << i
            if bin(avail).count("1") <= k:
                nxt = mask | avail
                dp[nxt] = min(dp[nxt], dp[mask] + 1)
                continue
            sub = avail
            while sub:
                if bin(sub).count("1") == k:
                    nxt = mask | sub
                    dp[nxt] = min(dp[nxt], dp[mask] + 1)
                sub = (sub - 1) & avail
        return dp[full]
