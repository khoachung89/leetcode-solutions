from typing import List


class Solution:
    def minCost(self, nums: List[int], k: int) -> int:
        n = len(nums)
        dp = [0] + [float("inf")] * n
        for i in range(1, n + 1):
            cnt = [0] * n
            trimmed = 0
            best = float("inf")
            for j in range(i - 1, -1, -1):
                x = nums[j]
                cnt[x] += 1
                if cnt[x] == 2:
                    trimmed += 2
                elif cnt[x] > 2:
                    trimmed += 1
                cand = dp[j] + k + trimmed
                if cand < best:
                    best = cand
            dp[i] = best
        return dp[n]
