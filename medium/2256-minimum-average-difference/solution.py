from typing import List


class Solution:
    def minimumAverageDifference(self, nums: List[int]) -> int:
        n = len(nums)
        total = sum(nums)
        prefix = 0
        best, best_i = -1, 0
        for i, x in enumerate(nums):
            prefix += x
            left = prefix // (i + 1)
            # The right part is empty for the last index; its average counts as 0.
            right = (total - prefix) // (n - i - 1) if i < n - 1 else 0
            diff = abs(left - right)
            if best < 0 or diff < best:
                best, best_i = diff, i
        return best_i
