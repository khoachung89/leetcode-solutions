from collections import Counter
from typing import List


class Solution:
    def minDistinctFreqPair(self, nums: List[int]) -> List[int]:
        freq = Counter(nums)
        values = sorted(freq)
        for i, x in enumerate(values):
            for y in values[i + 1:]:
                if freq[x] != freq[y]:
                    return [x, y]
        return [-1, -1]
