from typing import List


class Solution:
    def separateSquares(self, squares: List[List[int]]) -> float:
        events = []  # (y, change in the total width of squares the line crosses)
        total = 0
        for _, y, l in squares:
            events.append((y, l))
            events.append((y + l, -l))
            total += l * l
        events.sort()
        area = 0   # area below the sweep line (integer)
        width = 0  # total width of the squares the line currently crosses
        prev = events[0][0]
        for y, dw in events:
            gained = width * (y - prev)
            if width > 0 and 2 * (area + gained) >= total:
                return prev + (total - 2 * area) / (2 * width)
            area += gained
            width += dw
            prev = y
        return float(prev)
