from typing import List


class Solution:
    def getSneakyNumbers(self, nums: List[int]) -> List[int]:
        seen = [False] * len(nums)  # values are in 0..n-3
        result = []
        for x in nums:
            if seen[x]:
                result.append(x)
            seen[x] = True
        return result
