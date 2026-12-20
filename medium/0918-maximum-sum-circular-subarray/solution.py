from typing import List


class Solution:
    def maxSubarraySumCircular(self, nums: List[int]) -> int:
        total = 0
        cur_max = cur_min = 0
        best_max = best_min = nums[0]
        for x in nums:
            total += x
            cur_max = max(cur_max + x, x)  # Kadane for the largest sum
            best_max = max(best_max, cur_max)
            cur_min = min(cur_min + x, x)  # Kadane for the smallest sum
            best_min = min(best_min, cur_min)
        # If every number is negative, the wrapped answer would be the empty array.
        if best_max < 0:
            return best_max
        return max(best_max, total - best_min)
