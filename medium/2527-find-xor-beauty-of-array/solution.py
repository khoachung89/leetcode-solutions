from typing import List


class Solution:
    def xorBeauty(self, nums: List[int]) -> int:
        # Swapping i and j gives the same value, so all triples with i != j cancel in pairs.
        # Left: nums[i] & nums[k]; swapping i and k cancels i != k again. Left: nums[i].
        result = 0
        for x in nums:
            result ^= x
        return result
