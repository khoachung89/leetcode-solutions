from bisect import bisect_left
from typing import List


class Solution:
    def minAbsDifference(self, nums: List[int], goal: int) -> int:
        def subset_sums(arr: List[int]) -> List[int]:
            sums = [0]
            for x in arr:
                sums += [s + x for s in sums]
            return sums

        half = len(nums) // 2
        left = subset_sums(nums[:half])
        right = sorted(subset_sums(nums[half:]))
        best = abs(goal)
        for s in left:
            need = goal - s
            k = bisect_left(right, need)
            if k < len(right):
                best = min(best, right[k] - need)
            if k > 0:
                best = min(best, need - right[k - 1])
            if best == 0:
                return 0
        return best
