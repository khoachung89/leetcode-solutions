from typing import List


class Solution:
    def countPairs(self, coordinates: List[List[int]], k: int) -> int:
        seen = {}  # (x, y) -> how many earlier points sit there
        total = 0
        for x, y in coordinates:
            # The distance splits as a + (k - a) between the two XORs.
            for a in range(k + 1):
                total += seen.get((x ^ a, y ^ (k - a)), 0)
            seen[(x, y)] = seen.get((x, y), 0) + 1
        return total
