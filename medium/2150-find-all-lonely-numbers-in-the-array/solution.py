from collections import Counter
from typing import List


class Solution:
    def findLonely(self, nums: List[int]) -> List[int]:
        count = Counter(nums)
        # lonely: seen exactly once, and neither neighbour value is present
        return [x for x, c in count.items()
                if c == 1 and (x - 1) not in count and (x + 1) not in count]
