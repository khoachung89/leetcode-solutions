from typing import List

SIZE = 1001  # coordinates are in 0..1000


class DetectSquares:
    def __init__(self):
        self.cnt = [0] * (SIZE * SIZE)  # cnt[x * SIZE + y] = copies of point (x, y)
        self.cols = [[] for _ in range(SIZE)]  # distinct y values stored in column x

    def add(self, point: List[int]) -> None:
        x, y = point
        if self.cnt[x * SIZE + y] == 0:
            self.cols[x].append(y)
        self.cnt[x * SIZE + y] += 1

    def count(self, point: List[int]) -> int:
        x, y = point
        cnt = self.cnt
        total = 0
        for py in self.cols[x]:  # (x, py) is the corner straight above or below the query
            d = py - y
            if d == 0:
                continue
            same_col = cnt[x * SIZE + py]
            for nx in (x + d, x - d):  # the square can lie to the right or to the left
                if 0 <= nx < SIZE:
                    total += same_col * cnt[nx * SIZE + y] * cnt[nx * SIZE + py]
        return total
