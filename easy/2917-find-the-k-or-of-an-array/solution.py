from typing import List


class Solution:
    def findKOr(self, nums: List[int], k: int) -> int:
        result = 0
        for bit in range(31):
            # Count how many numbers have this bit set.
            count = sum((x >> bit) & 1 for x in nums)
            if count >= k:
                result |= 1 << bit
        return result
