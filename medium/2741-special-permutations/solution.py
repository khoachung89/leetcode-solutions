from typing import List


class Solution:
    def specialPerm(self, nums: List[int]) -> int:
        MOD = 10**9 + 7
        n = len(nums)
        full = (1 << n) - 1
        # dp[mask][last]: orderings of the elements in mask that end with nums[last]
        dp = [[0] * n for _ in range(1 << n)]
        for i in range(n):
            dp[1 << i][i] = 1
        for mask in range(1, full + 1):
            for last in range(n):
                ways = dp[mask][last]
                if ways == 0:
                    continue
                for nxt in range(n):
                    if mask >> nxt & 1:
                        continue
                    if nums[nxt] % nums[last] == 0 or nums[last] % nums[nxt] == 0:
                        m2 = mask | (1 << nxt)
                        dp[m2][nxt] = (dp[m2][nxt] + ways) % MOD
        return sum(dp[full]) % MOD
