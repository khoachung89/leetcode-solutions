from typing import List

MOD = 10**9 + 7


class Solution:
    def numberOfPermutations(self, n: int, requirements: List[List[int]]) -> int:
        req = [-1] * n
        for end, cnt in requirements:
            req[end] = cnt
        m = max(cnt for _, cnt in requirements)
        # dp[j] = ways for the prefix seen so far to hold exactly j inversions
        dp = [0] * (m + 1)
        dp[0] = 1
        if req[0] > 0:
            return 0
        for i in range(1, n):
            # the new element is smaller than k of the i before it, k in 0..i
            pre = [0] * (m + 2)
            for j in range(m + 1):
                pre[j + 1] = (pre[j] + dp[j]) % MOD
            dp = [(pre[j + 1] - pre[max(0, j - i)]) % MOD for j in range(m + 1)]
            if req[i] >= 0:
                keep = dp[req[i]]
                dp = [0] * (m + 1)
                dp[req[i]] = keep
        return dp[req[n - 1]]
