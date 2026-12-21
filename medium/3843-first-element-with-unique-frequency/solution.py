from collections import Counter
from typing import List


class Solution:
    def firstUniqueFreq(self, nums: List[int]) -> int:
        freq = Counter(nums)
        freq_of_freq = Counter(freq.values())
        for x in nums:
            if freq_of_freq[freq[x]] == 1:
                return x
        return -1
