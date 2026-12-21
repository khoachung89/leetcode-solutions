from typing import List


class Solution:
    def filterOccupiedIntervals(self, occupiedIntervals: List[List[int]], freeStart: int, freeEnd: int) -> List[List[int]]:
        merged = []
        for a, b in sorted(occupiedIntervals):
            if merged and a <= merged[-1][1] + 1:  # overlapping or touching
                merged[-1][1] = max(merged[-1][1], b)
            else:
                merged.append([a, b])
        result = []
        for a, b in merged:
            if a < freeStart:  # part left of the free window
                result.append([a, min(b, freeStart - 1)])
            if b > freeEnd:  # part right of the free window
                result.append([max(a, freeEnd + 1), b])
        return result
