from collections import Counter
from typing import List


class Solution:
    def isPossibleToSplit(self, nums: List[int]) -> bool:
        # each half takes a value at most once, so no value may appear more than twice
        return max(Counter(nums).values()) <= 2
