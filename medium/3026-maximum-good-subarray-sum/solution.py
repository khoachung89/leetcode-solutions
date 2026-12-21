from typing import List


class Solution:
    def maximumSubarraySum(self, nums: List[int], k: int) -> int:
        # For each value, the smallest prefix sum just before an occurrence of it.
        min_before = {}
        prefix = 0
        best = None
        for v in nums:
            if v not in min_before or prefix < min_before[v]:
                min_before[v] = prefix
            prefix += v  # sum of nums[0..j]
            for start in (v - k, v + k):  # values allowed at the left end
                if start in min_before:
                    candidate = prefix - min_before[start]
                    if best is None or candidate > best:
                        best = candidate
        return 0 if best is None else best
