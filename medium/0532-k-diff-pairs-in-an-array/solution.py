from collections import Counter
from typing import List


class Solution:
    def findPairs(self, nums: List[int], k: int) -> int:
        count = Counter(nums)
        if k == 0:
            # A pair (x, x) needs the value at least twice.
            return sum(1 for c in count.values() if c > 1)
        # Count each distinct x whose partner x + k also exists.
        return sum(1 for x in count if x + k in count)
