from typing import List


class Solution:
    def maxIncreasingGroups(self, usageLimits: List[int]) -> int:
        total = 0  # usage available from the smallest limits seen so far
        k = 0      # groups built so far (sizes 1..k)
        for u in sorted(usageLimits):
            total += u
            # Group k+1 needs the running total to reach 1 + 2 + ... + (k+1).
            if total >= (k + 1) * (k + 2) // 2:
                k += 1
        return k
