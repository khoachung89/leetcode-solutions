from typing import List


class Solution:
    def spiralMatrixIII(self, rows: int, cols: int, rStart: int, cStart: int) -> List[List[int]]:
        dirs = [(0, 1), (1, 0), (0, -1), (-1, 0)]  # east, south, west, north
        total = rows * cols
        out = [[rStart, cStart]]
        r, c = rStart, cStart
        step, d = 1, 0
        while len(out) < total:
            # Each run length is used twice: east+south with `step`, then west+north with `step`, then step grows.
            for _ in range(2):
                dr, dc = dirs[d]
                for _ in range(step):
                    r += dr
                    c += dc
                    if 0 <= r < rows and 0 <= c < cols:
                        out.append([r, c])
                d = (d + 1) % 4
            step += 1
        return out
