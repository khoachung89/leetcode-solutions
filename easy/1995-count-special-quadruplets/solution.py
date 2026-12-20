from collections import defaultdict
from typing import List


class Solution:
    def countQuadruplets(self, nums: List[int]) -> int:
        # rewrite a + b + c == d as a + b == d - c and fix the split point b
        n = len(nums)
        diff = defaultdict(int)  # counts of nums[d] - nums[c] for b < c < d
        total = 0
        for b in range(n - 3, 0, -1):
            c = b + 1
            for d in range(c + 1, n):
                diff[nums[d] - nums[c]] += 1
            for a in range(b):
                total += diff[nums[a] + nums[b]]
        return total
