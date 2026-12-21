from typing import List


class Solution:
    def separateSquares(self, squares: List[List[int]]) -> float:
        xs = sorted({v for x, _, l in squares for v in (x, x + l)})
        index = {v: i for i, v in enumerate(xs)}
        m = len(xs) - 1  # number of elementary x-intervals
        cover = [0] * (4 * m)
        length = [0] * (4 * m)  # covered width inside each node

        def update(node: int, lo: int, hi: int, a: int, b: int, delta: int) -> None:
            if b <= lo or hi <= a:
                return
            if a <= lo and hi <= b:
                cover[node] += delta
            else:
                mid = (lo + hi) // 2
                update(2 * node, lo, mid, a, b, delta)
                update(2 * node + 1, mid, hi, a, b, delta)
            if cover[node] > 0:
                length[node] = xs[hi] - xs[lo]
            elif hi - lo == 1:
                length[node] = 0
            else:
                length[node] = length[2 * node] + length[2 * node + 1]

        events = []
        for x, y, l in squares:
            events.append((y, 1, index[x], index[x + l]))
            events.append((y + l, -1, index[x], index[x + l]))
        events.sort()

        strips = []  # (bottom y, height, covered width)
        total = 0
        prev_y = events[0][0]
        for y, delta, a, b in events:
            if y > prev_y:
                width = length[1]
                strips.append((prev_y, y - prev_y, width))
                total += width * (y - prev_y)
                prev_y = y
            update(1, 0, m, a, b, delta)

        half = total / 2
        acc = 0
        for bottom, height, width in strips:
            if width > 0 and acc + width * height >= half:
                return bottom + (half - acc) / width
            acc += width * height
        return float(prev_y)
