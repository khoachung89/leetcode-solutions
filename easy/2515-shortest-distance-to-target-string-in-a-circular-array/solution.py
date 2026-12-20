from typing import List


class Solution:
    def closestTarget(self, words: List[str], target: str, startIndex: int) -> int:
        n = len(words)
        best = -1
        for i, w in enumerate(words):
            if w == target:
                gap = abs(i - startIndex)
                dist = min(gap, n - gap)  # go straight or wrap around
                if best == -1 or dist < best:
                    best = dist
        return best
