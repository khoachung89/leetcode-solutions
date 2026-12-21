from typing import List


class Solution:
    def canSortArray(self, nums: List[int]) -> bool:
        prev_max = 0  # largest value of the previous group
        i, n = 0, len(nums)
        while i < n:
            bits = bin(nums[i]).count("1")
            lo = hi = nums[i]
            while i < n and bin(nums[i]).count("1") == bits:
                lo, hi = min(lo, nums[i]), max(hi, nums[i])
                i += 1
            if lo < prev_max:
                return False
            prev_max = hi
        return True
