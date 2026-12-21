from collections import Counter
from typing import List


class Solution:
    def partitionArray(self, nums: List[int], k: int) -> bool:
        n = len(nums)
        if n % k:
            return False
        groups = n // k
        # each value may appear at most once per group
        return max(Counter(nums).values()) <= groups
