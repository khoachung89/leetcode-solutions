from math import gcd
from typing import List


class Solution:
    def countPairs(self, nums: List[int], k: int) -> int:
        # Only gcd(x, k) matters for whether x * y is divisible by k.
        freq = {}
        for x in nums:
            g = gcd(x, k)
            freq[g] = freq.get(g, 0) + 1
        keys = list(freq)
        total = 0
        for a in range(len(keys)):
            ga = keys[a]
            for b in range(a, len(keys)):
                gb = keys[b]
                if ga * gb % k == 0:
                    if a == b:
                        total += freq[ga] * (freq[ga] - 1) // 2
                    else:
                        total += freq[ga] * freq[gb]
        return total
