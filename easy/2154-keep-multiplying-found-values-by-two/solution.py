from typing import List


class Solution:
    def findFinalValue(self, nums: List[int], original: int) -> int:
        present = set(nums)
        while original in present:
            original *= 2
        return original
