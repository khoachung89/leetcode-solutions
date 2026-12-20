from typing import List


class Solution:
    def alternatingSubarray(self, nums: List[int]) -> int:
        n = len(nums)
        best = -1
        i = 0
        while i < n - 1:
            if nums[i + 1] - nums[i] != 1:
                i += 1
                continue
            # differences must go +1, -1, +1, ... from index i
            j = i + 1
            while j + 1 < n and nums[j + 1] - nums[j] == (1 if (j + 1 - i) % 2 == 1 else -1):
                j += 1
            best = max(best, j - i + 1)
            i = j  # the last element may start the next run
        return best
