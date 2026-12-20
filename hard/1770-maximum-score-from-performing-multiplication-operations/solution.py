from typing import List


class Solution:
    def maximumScore(self, nums: List[int], multipliers: List[int]) -> int:
        n, m = len(nums), len(multipliers)
        # dp[left] = best score from operation i onward, having taken `left` from the left
        dp = [0] * (m + 1)
        for i in range(m - 1, -1, -1):
            mult = multipliers[i]
            nxt = [0] * (i + 1)
            for left in range(i + 1):
                right = n - 1 - (i - left)
                take_left = mult * nums[left] + dp[left + 1]
                take_right = mult * nums[right] + dp[left]
                nxt[left] = take_left if take_left > take_right else take_right
            dp = nxt
        return dp[0]
