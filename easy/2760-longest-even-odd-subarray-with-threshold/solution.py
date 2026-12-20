from typing import List


class Solution:
    def longestAlternatingSubarray(self, nums: List[int], threshold: int) -> int:
        best = cur = 0  # cur: length of the valid run ending at the current index
        for i, x in enumerate(nums):
            if x > threshold:
                cur = 0
            elif cur > 0 and x % 2 != nums[i - 1] % 2:
                cur += 1  # parity flips: extend the run
            elif x % 2 == 0:
                cur = 1  # an even value can start a new run
            else:
                cur = 0
            best = max(best, cur)
        return best
