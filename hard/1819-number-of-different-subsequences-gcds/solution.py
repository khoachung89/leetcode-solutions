from math import gcd
from typing import List


class Solution:
    def countDifferentSubsequenceGCDs(self, nums: List[int]) -> int:
        mx = max(nums)
        present = [False] * (mx + 1)
        for x in nums:
            present[x] = True
        count = 0
        for g in range(1, mx + 1):
            # g is achievable iff the gcd of all present multiples of g equals g.
            cur = 0
            for m in range(g, mx + 1, g):
                if present[m]:
                    cur = gcd(cur, m)
                    if cur == g:
                        count += 1
                        break
        return count
