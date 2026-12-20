from typing import List


class Solution:
    def minimumDeletions(self, nums: List[int]) -> int:
        n = len(nums)
        a = nums.index(min(nums))
        b = nums.index(max(nums))
        i, j = min(a, b), max(a, b)
        # Both from the front, both from the back, or one from each side.
        return min(j + 1, n - i, (i + 1) + (n - j))
