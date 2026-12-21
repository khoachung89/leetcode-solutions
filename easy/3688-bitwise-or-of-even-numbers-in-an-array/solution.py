from typing import List


class Solution:
    def evenNumberBitwiseORs(self, nums: List[int]) -> int:
        result = 0
        for x in nums:
            if x % 2 == 0:
                result |= x
        return result
