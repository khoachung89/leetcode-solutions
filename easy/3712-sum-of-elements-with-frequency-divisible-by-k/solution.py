from collections import Counter
from typing import List


class Solution:
    def sumDivisibleByK(self, nums: List[int], k: int) -> int:
        freq = Counter(nums)
        # a value contributes every one of its copies when its count is a multiple of k
        return sum(v * c for v, c in freq.items() if c % k == 0)
