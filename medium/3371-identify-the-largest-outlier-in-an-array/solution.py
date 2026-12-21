from collections import Counter
from typing import List


class Solution:
    def getLargestOutlier(self, nums: List[int]) -> int:
        total = sum(nums)
        count = Counter(nums)
        best = None
        for x in count:
            rest = total - x  # the special numbers plus their sum = 2 * sum element
            if rest % 2:
                continue
            s = rest // 2
            need = 2 if s == x else 1  # the sum element must be a different index
            if count.get(s, 0) >= need and (best is None or x > best):
                best = x
        return best
