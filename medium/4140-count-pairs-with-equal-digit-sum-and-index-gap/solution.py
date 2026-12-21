from collections import defaultdict
from typing import List


class Solution:
    def countPairs(self, nums: List[int], d: int) -> int:
        def digit_sum(x):
            s = 0
            while x:
                s += x % 10
                x //= 10
            return s

        sums = [digit_sum(x) for x in nums]
        seen = defaultdict(int)  # digit sum -> count among indices <= j - d
        total = 0
        for j in range(len(nums)):
            if j - d >= 0:
                seen[sums[j - d]] += 1
            total += seen[sums[j]]
        return total
