from typing import List


class Solution:
    def subarraysDivByK(self, nums: List[int], k: int) -> int:
        # count[r] = how many prefixes so far have sum ≡ r (mod k); the empty prefix has remainder 0.
        count = [0] * k
        count[0] = 1
        prefix = 0
        total = 0
        for x in nums:
            prefix = (prefix + x) % k  # Python's % is already non-negative for k > 0
            total += count[prefix]
            count[prefix] += 1
        return total
