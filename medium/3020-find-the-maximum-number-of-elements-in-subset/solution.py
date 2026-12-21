from collections import Counter
from typing import List


class Solution:
    def maximumLength(self, nums: List[int]) -> int:
        count = Counter(nums)
        best = 0
        ones = count.get(1, 0)
        if ones:
            best = ones if ones % 2 else ones - 1  # 1, 1, ..., 1 needs an odd length
        for start in count:
            if start == 1:
                continue
            length, x = 0, start
            while count.get(x, 0) >= 2:  # x can sit on both sides of the peak
                x *= x
                length += 2
            length += 1 if count.get(x, 0) else -1  # x is the peak, or step back one level
            best = max(best, length)
        return best
