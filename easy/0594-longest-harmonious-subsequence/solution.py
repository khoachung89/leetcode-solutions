from collections import Counter
from typing import List


class Solution:
    def findLHS(self, nums: List[int]) -> int:
        count = Counter(nums)
        best = 0
        # A harmonious subsequence uses only the values x and x + 1 (both present).
        for x, c in count.items():
            if x + 1 in count:
                best = max(best, c + count[x + 1])
        return best
