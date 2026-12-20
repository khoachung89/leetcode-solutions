from typing import List


class Solution:
    def longestSquareStreak(self, nums: List[int]) -> int:
        present = set(nums)
        best = 0
        for x in present:
            length = 0
            cur = x
            while cur in present:
                length += 1
                cur = cur * cur
            best = max(best, length)
        return best if best >= 2 else -1
