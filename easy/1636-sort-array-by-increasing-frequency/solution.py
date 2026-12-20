from collections import Counter
from typing import List


class Solution:
    def frequencySort(self, nums: List[int]) -> List[int]:
        freq = Counter(nums)
        # Rarer values first; among equally frequent values, the larger value first.
        return sorted(nums, key=lambda x: (freq[x], -x))
