from typing import List


class Solution:
    def minOperations(self, nums: List[int]) -> int:
        n = len(nums)
        vals = sorted(set(nums))  # values we could keep, each at most once
        keep = 0
        right = 0
        for left, low in enumerate(vals):
            # the final range is [low, low + n - 1]; count distinct values inside it
            while right < len(vals) and vals[right] <= low + n - 1:
                right += 1
            keep = max(keep, right - left)
        return n - keep
