from collections import Counter
from typing import List


class Solution:
    def destroyTargets(self, nums: List[int], space: int) -> int:
        count = Counter(x % space for x in nums)  # remainder -> how many targets share it
        best = max(count.values())
        return min(x for x in nums if count[x % space] == best)
