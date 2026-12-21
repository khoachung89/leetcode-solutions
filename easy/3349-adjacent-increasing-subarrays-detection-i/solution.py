from typing import List


class Solution:
    def hasIncreasingSubarrays(self, nums: List[int], k: int) -> bool:
        prev, cur = 0, 0  # lengths of the previous and the current strictly increasing run
        for i, x in enumerate(nums):
            if i > 0 and x > nums[i - 1]:
                cur += 1
            else:
                prev, cur = cur, 1
            if cur >= 2 * k or min(prev, cur) >= k:
                return True
        return False
