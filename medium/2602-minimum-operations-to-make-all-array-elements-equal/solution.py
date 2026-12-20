from bisect import bisect_left
from typing import List


class Solution:
    def minOperations(self, nums: List[int], queries: List[int]) -> List[int]:
        nums = sorted(nums)
        n = len(nums)
        prefix = [0] * (n + 1)
        for i, x in enumerate(nums):
            prefix[i + 1] = prefix[i] + x
        result = []
        for q in queries:
            i = bisect_left(nums, q)  # nums[:i] are < q
            left = q * i - prefix[i]
            right = (prefix[n] - prefix[i]) - q * (n - i)
            result.append(left + right)
        return result
