from typing import List


class Solution:
    def subarraySum(self, nums: List[int]) -> int:
        prefix = [0]
        for x in nums:
            prefix.append(prefix[-1] + x)
        total = 0
        for i, x in enumerate(nums):
            start = max(0, i - x)
            total += prefix[i + 1] - prefix[start]
        return total
