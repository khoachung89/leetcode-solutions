from typing import List


class Solution:
    def queryResults(self, limit: int, queries: List[List[int]]) -> List[int]:
        ball_color = {}   # ball -> its current color
        color_count = {}  # color -> how many balls have it (only positive counts kept)
        result = []
        for ball, color in queries:
            old = ball_color.get(ball)
            if old is not None:
                color_count[old] -= 1
                if color_count[old] == 0:
                    del color_count[old]
            ball_color[ball] = color
            color_count[color] = color_count.get(color, 0) + 1
            result.append(len(color_count))
        return result
