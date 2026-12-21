from typing import List


class Solution:
    def countCompleteDayPairs(self, hours: List[int]) -> int:
        seen = [0] * 24  # seen[r] = earlier hours with remainder r
        pairs = 0
        for h in hours:
            r = h % 24
            pairs += seen[(24 - r) % 24]
            seen[r] += 1
        return pairs
