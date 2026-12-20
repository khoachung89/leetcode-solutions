from typing import List


class Solution:
    def countPartitions(self, nums: List[int], k: int) -> int:
        MOD = 10**9 + 7
        if sum(nums) < 2 * k:
            return 0
        # dp[s] = number of subsets whose sum is exactly s (only s < k matters).
        dp = [0] * k
        dp[0] = 1
        total = 1
        for x in nums:
            total = total * 2 % MOD
            for s in range(k - 1, x - 1, -1):
                dp[s] = (dp[s] + dp[s - x]) % MOD
        small = sum(dp) % MOD
        # A subset with sum < k ruins the partition whether it is the first or the second group.
        return (total - 2 * small) % MOD
