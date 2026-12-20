from typing import List


class Solution:
    def countPoints(self, points: List[List[int]], queries: List[List[int]]) -> List[int]:
        answer = []
        for cx, cy, r in queries:
            r2 = r * r
            count = 0
            for x, y in points:
                dx, dy = x - cx, y - cy
                if dx * dx + dy * dy <= r2:  # compare squared distances, no sqrt
                    count += 1
            answer.append(count)
        return answer
