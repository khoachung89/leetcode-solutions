from typing import List


class Solution:
    def numSubarrayBoundedMax(self, nums: List[int], left: int, right: int) -> int:
        last_big = -1  # last index with a value > right (no subarray may contain it)
        last_in = -1  # last index with a value in [left, right]
        total = 0
        for j, v in enumerate(nums):
            if v > right:
                last_big = j
            if v >= left:
                last_in = j
            # subarrays ending at j that start after last_big and reach back to last_in
            total += last_in - last_big
        return total
