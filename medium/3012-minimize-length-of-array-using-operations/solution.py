from typing import List


class Solution:
    def minimumArrayLength(self, nums: List[int]) -> int:
        m = min(nums)
        if any(v % m for v in nums):
            return 1  # some v % m is a new, smaller value that wipes out everything else
        return (nums.count(m) + 1) // 2
