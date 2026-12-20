from typing import List


class Solution:
    def beautifulSubarrays(self, nums: List[int]) -> int:
        # A subarray can be zeroed exactly when every bit appears an even number of times,
        # i.e. its XOR is 0, i.e. two prefix XORs are equal.
        seen = {0: 1}
        prefix = 0
        count = 0
        for x in nums:
            prefix ^= x
            count += seen.get(prefix, 0)
            seen[prefix] = seen.get(prefix, 0) + 1
        return count
