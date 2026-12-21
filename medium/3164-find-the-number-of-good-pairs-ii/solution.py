from collections import Counter
from typing import List


class Solution:
    def numberOfPairs(self, nums1: List[int], nums2: List[int], k: int) -> int:
        # a is divisible by b * k  <=>  a % k == 0 and a // k is a multiple of b
        quotients = [a // k for a in nums1 if a % k == 0]
        if not quotients:
            return 0
        top = max(quotients)
        reduced = [0] * (top + 1)
        for q in quotients:
            reduced[q] += 1
        total = 0
        for b, times in Counter(nums2).items():
            # reduced[b::b] are the counts at b, 2b, 3b, ... (harmonic sum over distinct b)
            total += sum(reduced[b::b]) * times
        return total
