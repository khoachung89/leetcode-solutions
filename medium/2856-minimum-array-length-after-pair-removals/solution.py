from collections import Counter
from typing import List


class Solution:
    def minLengthAfterRemovals(self, nums: List[int]) -> int:
        n = len(nums)
        m = max(Counter(nums).values())  # size of the most frequent value
        if 2 * m > n:
            # Every other element pairs off with the majority value; the rest stays.
            return 2 * m - n
        return n % 2
