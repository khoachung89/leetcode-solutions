from typing import List


class Solution:
    def countAlternatingSubarrays(self, nums: List[int]) -> int:
        total = 0
        run = 0  # length of the alternating run ending here = subarrays ending here
        for i, x in enumerate(nums):
            run = run + 1 if i > 0 and x != nums[i - 1] else 1
            total += run
        return total
