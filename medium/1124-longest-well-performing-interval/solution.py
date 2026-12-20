from typing import List


class Solution:
    def longestWPI(self, hours: List[int]) -> int:
        # Score +1 for a tiring day (> 8 hours), -1 otherwise; we want the longest
        # interval with a positive score sum.
        first = {}  # prefix score -> first index where it appeared
        score = 0
        best = 0
        for i, h in enumerate(hours):
            score += 1 if h > 8 else -1
            if score > 0:
                best = i + 1  # the whole prefix works
            elif score - 1 in first:
                # Prefix sums move by 1 per step, so score - 1 is the earliest smaller prefix.
                best = max(best, i - first[score - 1])
            if score not in first:
                first[score] = i
        return best
