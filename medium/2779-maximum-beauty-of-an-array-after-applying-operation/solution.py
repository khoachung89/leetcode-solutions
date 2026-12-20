from typing import List


class Solution:
    def maximumBeauty(self, nums: List[int], k: int) -> int:
        values = sorted(nums)
        best = left = 0
        for right, v in enumerate(values):
            # two values can meet iff they differ by at most 2k
            while v - values[left] > 2 * k:
                left += 1
            best = max(best, right - left + 1)
        return best
