from collections import Counter
from typing import List


class Solution:
    def firstUniqueEven(self, nums: List[int]) -> int:
        freq = Counter(nums)
        for x in nums:
            if x % 2 == 0 and freq[x] == 1:
                return x
        return -1
