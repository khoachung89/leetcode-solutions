from typing import List


class Solution:
    def zeroFilledSubarray(self, nums: List[int]) -> int:
        total = run = 0
        for x in nums:
            run = run + 1 if x == 0 else 0
            total += run  # zero subarrays that end here
        return total
