from collections import Counter
from typing import List


class Solution:
    def findLeastNumOfUniqueInts(self, arr: List[int], k: int) -> int:
        freqs = sorted(Counter(arr).values())  # rarest values first
        remaining = len(freqs)
        for f in freqs:
            if k < f:
                break  # cannot wipe out this value (or any later, larger one)
            k -= f
            remaining -= 1
        return remaining
