from typing import List


class Solution:
    def rearrangeArray(self, nums: List[int]) -> List[int]:
        a = sorted(nums)
        # swap the pairs (1, 2), (3, 4), ...: the result zigzags low, high, low, high, ...
        for i in range(1, len(a) - 1, 2):
            a[i], a[i + 1] = a[i + 1], a[i]
        return a
