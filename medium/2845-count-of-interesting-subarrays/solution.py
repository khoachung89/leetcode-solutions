from typing import List


class Solution:
    def countInterestingSubarrays(self, nums: List[int], modulo: int, k: int) -> int:
        seen = {0: 1}  # prefix count (mod modulo) -> how many prefixes have it
        prefix = 0
        ans = 0
        for x in nums:
            if x % modulo == k:
                prefix = (prefix + 1) % modulo
            # need an earlier prefix p with (prefix - p) % modulo == k
            ans += seen.get((prefix - k) % modulo, 0)
            seen[prefix] = seen.get(prefix, 0) + 1
        return ans
