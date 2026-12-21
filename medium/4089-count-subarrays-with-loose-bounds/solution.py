from typing import List


class Solution:
    def countSubarrays(self, nums: List[int], minK: int, maxK: int) -> int:
        # every subarray inside a run of in-range values counts; a run of
        # length L ending at i adds L subarrays that end at i
        total = 0
        run = 0
        for x in nums:
            if minK <= x <= maxK:
                run += 1
                total += run
            else:
                run = 0
        return total
