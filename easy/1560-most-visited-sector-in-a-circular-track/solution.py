from typing import List


class Solution:
    def mostVisited(self, n: int, rounds: List[int]) -> List[int]:
        start, finish = rounds[0], rounds[-1]
        # Full laps add one visit to every sector, so only the partial
        # stretch from start to finish (walking forward) gets one extra.
        if start <= finish:
            return list(range(start, finish + 1))
        return list(range(1, finish + 1)) + list(range(start, n + 1))
