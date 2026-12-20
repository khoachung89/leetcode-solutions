from typing import List


class Solution:
    def dominantIndex(self, nums: List[int]) -> int:
        best, second, idx = -1, -1, -1
        for i, x in enumerate(nums):
            if x > best:
                best, second, idx = x, best, i
            elif x > second:
                second = x
        return idx if best >= 2 * second else -1
