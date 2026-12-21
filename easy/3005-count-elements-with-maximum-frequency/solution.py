from collections import Counter
from typing import List


class Solution:
    def maxFrequencyElements(self, nums: List[int]) -> int:
        freq = Counter(nums)
        top = max(freq.values())
        return sum(f for f in freq.values() if f == top)
