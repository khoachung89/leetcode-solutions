from bisect import bisect_right
from typing import List


class Solution:
    def gcdValues(self, nums: List[int], queries: List[int]) -> List[int]:
        mx = max(nums)
        freq = [0] * (mx + 1)
        for x in nums:
            freq[x] += 1
        # exact[g] = number of pairs whose gcd is exactly g
        exact = [0] * (mx + 1)
        for g in range(mx, 0, -1):
            c = sum(freq[g::g])  # values divisible by g
            pairs = c * (c - 1) // 2  # pairs whose gcd is a multiple of g
            for h in range(2 * g, mx + 1, g):
                pairs -= exact[h]
            exact[g] = pairs
        # prefix[g] = number of pairs with gcd <= g
        prefix = [0] * (mx + 1)
        for g in range(1, mx + 1):
            prefix[g] = prefix[g - 1] + exact[g]
        # The q-th (0-based) value is the smallest g with prefix[g] > q.
        return [bisect_right(prefix, q) for q in queries]
