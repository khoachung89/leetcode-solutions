from typing import List


class Solution:
    def maximumCount(self, nums: List[int]) -> int:
        def first_at_least(target: int) -> int:
            lo, hi = 0, len(nums)
            while lo < hi:
                mid = (lo + hi) // 2
                if nums[mid] < target:
                    lo = mid + 1
                else:
                    hi = mid
            return lo

        negatives = first_at_least(0)  # everything before the first value >= 0
        positives = len(nums) - first_at_least(1)  # everything from the first value >= 1
        return max(negatives, positives)
