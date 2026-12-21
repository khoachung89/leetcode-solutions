from typing import List


class Solution:
    def countArrays(self, digitSum: List[int]) -> int:
        MOD = 10**9 + 7
        MAXV = 5000
        dsum = [0] * (MAXV + 1)
        for v in range(1, MAXV + 1):
            dsum[v] = dsum[v // 10] + v % 10
        # ways[v]: valid prefixes whose last element is v
        ways = [1 if dsum[v] == digitSum[0] else 0 for v in range(MAXV + 1)]
        for t in digitSum[1:]:
            nxt = [0] * (MAXV + 1)
            running = 0  # sum of ways[u] for u <= v
            for v in range(MAXV + 1):
                running = (running + ways[v]) % MOD
                if dsum[v] == t:
                    nxt[v] = running
            ways = nxt
        return sum(ways) % MOD
