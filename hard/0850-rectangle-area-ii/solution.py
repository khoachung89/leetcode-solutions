from typing import List

MOD = 10**9 + 7


class Solution:
    def rectangleArea(self, rectangles: List[List[int]]) -> int:
        ys = sorted({y for _, y1, _, y2 in rectangles for y in (y1, y2)})
        index = {y: i for i, y in enumerate(ys)}
        # events: (x, +1 when a rectangle opens / -1 when it closes, y1, y2)
        events = []
        for x1, y1, x2, y2 in rectangles:
            events.append((x1, 1, y1, y2))
            events.append((x2, -1, y1, y2))
        events.sort()
        cover = [0] * len(ys)  # cover[i] = open rectangles over the strip ys[i]..ys[i+1]
        covered = 0  # total covered length on the sweep line
        prev_x = events[0][0] if events else 0
        area = 0
        for x, delta, y1, y2 in events:
            area = (area + covered * (x - prev_x)) % MOD
            prev_x = x
            for i in range(index[y1], index[y2]):
                cover[i] += delta
            covered = sum(ys[i + 1] - ys[i] for i in range(len(ys) - 1) if cover[i] > 0)
        return area
