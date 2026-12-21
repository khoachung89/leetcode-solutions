from collections import Counter
from typing import List


class Solution:
    def maxEqualAdjacentPairs(self, nums: List[int]) -> int:
        base = 0
        pairs = Counter()
        for a, b in zip(nums, nums[1:]):
            if a == b:
                base += 1
            else:
                pairs[(min(a, b), max(a, b))] += 1
        # Replacing x by y keeps every equal pair and fixes every adjacent {x, y} pair.
        return base + max(pairs.values(), default=0)
