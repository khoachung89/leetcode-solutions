from typing import List


class Solution:
    def leastBricks(self, wall: List[List[int]]) -> int:
        edges = {}  # distance from the left side -> rows with a brick edge there
        best = 0
        for row in wall:
            pos = 0
            for width in row[:-1]:  # the right border of the wall does not count
                pos += width
                edges[pos] = edges.get(pos, 0) + 1
                best = max(best, edges[pos])
        return len(wall) - best
