import heapq
from typing import List


class Solution:
    def furthestBuilding(self, heights: List[int], bricks: int, ladders: int) -> int:
        climbs = []  # min-heap of the climbs currently covered by ladders
        for i in range(len(heights) - 1):
            d = heights[i + 1] - heights[i]
            if d <= 0:
                continue
            heapq.heappush(climbs, d)
            if len(climbs) > ladders:
                bricks -= heapq.heappop(climbs)  # the smallest climb is paid with bricks
                if bricks < 0:
                    return i
        return len(heights) - 1
