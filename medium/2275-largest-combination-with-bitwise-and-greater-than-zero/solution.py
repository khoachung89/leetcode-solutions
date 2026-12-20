from typing import List


class Solution:
    def largestCombination(self, candidates: List[int]) -> int:
        best = 0
        # The AND of a group is positive iff some bit is set in every member,
        # so the best group is all numbers sharing the most popular bit.
        for bit in range(24):  # candidates are at most 10^7 < 2^24
            count = 0
            for x in candidates:
                if x >> bit & 1:
                    count += 1
            best = max(best, count)
        return best
