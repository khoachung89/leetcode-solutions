from typing import List


class Solution:
    def countQuadruplets(self, nums: List[int]) -> int:
        n = len(nums)
        # dp[j]: pairs (i, k) seen so far with i < j < k and nums[i] < nums[k] < nums[j]
        dp = [0] * n
        ans = 0
        for cur in range(n):
            smaller = 0  # indices before j (and before cur) with a value below nums[cur]
            v = nums[cur]
            for j in range(cur):
                if nums[j] < v:
                    smaller += 1
                    ans += dp[j]
                else:
                    dp[j] += smaller
        return ans
