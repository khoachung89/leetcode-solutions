from typing import List


class Solution:
    def minXor(self, nums: List[int], k: int) -> int:
        n = len(nums)
        px = [0] * (n + 1)
        for i, x in enumerate(nums):
            px[i + 1] = px[i] ^ x

        INF = float("inf")
        # dp[i]: best largest XOR when nums[:i] is cut into the current number of parts
        dp = [INF] * (n + 1)
        for i in range(1, n + 1):
            dp[i] = px[i]
        for parts in range(2, k + 1):
            ndp = [INF] * (n + 1)
            for i in range(parts, n + 1):
                pi = px[i]
                best = INF
                for p in range(parts - 1, i):
                    cand = dp[p]
                    seg = pi ^ px[p]
                    if seg > cand:
                        cand = seg
                    if cand < best:
                        best = cand
                ndp[i] = best
            dp = ndp
        return dp[n]
