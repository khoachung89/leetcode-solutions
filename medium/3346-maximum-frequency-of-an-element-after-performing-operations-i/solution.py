from bisect import bisect_left, bisect_right
from collections import Counter
from typing import List


class Solution:
    def maxFrequency(self, nums: List[int], k: int, numOperations: int) -> int:
        nums = sorted(nums)
        n = len(nums)
        best = 0
        # target equal to an existing value v: its copies are free, the others in [v-k, v+k] cost one operation each
        for v, f in Counter(nums).items():
            reach = bisect_right(nums, v + k) - bisect_left(nums, v - k)
            best = max(best, min(reach, f + numOperations))
        # any target: every element changed, so count the most values inside a window of width 2k
        left = 0
        for right in range(n):
            while nums[right] - nums[left] > 2 * k:
                left += 1
            best = max(best, min(right - left + 1, numOperations))
        return best
