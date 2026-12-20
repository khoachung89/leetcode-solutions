from typing import List


class Solution:
    def subarraySum(self, nums: List[int], k: int) -> int:
        seen = {0: 1}  # prefix sum -> how many prefixes have it (the empty prefix is 0)
        prefix = count = 0
        for x in nums:
            prefix += x
            # A subarray ending here sums to k when an earlier prefix equals prefix - k.
            count += seen.get(prefix - k, 0)
            seen[prefix] = seen.get(prefix, 0) + 1
        return count
