from collections import defaultdict
from typing import List


class Solution:
    def numberOfArithmeticSlices(self, nums: List[int]) -> int:
        # dp[i][d] = number of arithmetic subsequences of length >= 2 that end at i with difference d.
        dp = [defaultdict(int) for _ in nums]
        total = 0
        for i in range(len(nums)):
            for j in range(i):
                d = nums[i] - nums[j]
                c = dp[j].get(d, 0)
                total += c  # every sequence ending at j grows to length >= 3 by adding nums[i]
                dp[i][d] += c + 1  # those, plus the new pair (j, i)
        return total
