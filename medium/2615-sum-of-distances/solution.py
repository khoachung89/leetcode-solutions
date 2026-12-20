from collections import defaultdict
from typing import List


class Solution:
    def distance(self, nums: List[int]) -> List[int]:
        positions = defaultdict(list)
        for i, x in enumerate(nums):
            positions[x].append(i)
        ans = [0] * len(nums)
        for idx in positions.values():
            total = sum(idx)
            m = len(idx)
            left_sum = 0  # sum of the indices before idx[t]
            for t, i in enumerate(idx):
                left = i * t - left_sum
                right = (total - left_sum - i) - i * (m - t - 1)
                ans[i] = left + right
                left_sum += i
        return ans
