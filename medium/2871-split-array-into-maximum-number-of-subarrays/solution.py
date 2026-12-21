from typing import List


class Solution:
    def maxSubarrays(self, nums: List[int]) -> int:
        pieces = 0
        cur = -1  # all bits set: neutral for AND
        for x in nums:
            cur &= x
            if cur == 0:
                pieces += 1
                cur = -1
        return max(pieces, 1)
