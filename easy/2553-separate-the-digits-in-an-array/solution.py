from typing import List


class Solution:
    def separateDigits(self, nums: List[int]) -> List[int]:
        result = []
        for x in nums:
            result.extend(int(ch) for ch in str(x))
        return result
