from typing import List


class Solution:
    def maxNonOverlapping(self, nums: List[int], target: int) -> int:
        seen = {0}  # prefix sums since the last chosen subarray ended
        prefix = 0
        count = 0
        for x in nums:
            prefix += x
            if prefix - target in seen:
                # greedily close a subarray here and start fresh
                count += 1
                seen = {prefix}
            else:
                seen.add(prefix)
        return count
