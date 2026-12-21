from collections import Counter
from typing import List


class Solution:
    def minOperations(self, nums: List[int]) -> int:
        ops = 0
        for c in Counter(nums).values():
            if c == 1:
                return -1
            ops += (c + 2) // 3  # ceil(c / 3)
        return ops
