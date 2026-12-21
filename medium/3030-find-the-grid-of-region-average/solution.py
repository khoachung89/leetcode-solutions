from typing import List


class Solution:
    def resultGrid(self, image: List[List[int]], threshold: int) -> List[List[int]]:
        m, n = len(image), len(image[0])
        total = [[0] * n for _ in range(m)]  # sum of the averages of regions covering a cell
        count = [[0] * n for _ in range(m)]  # number of regions covering a cell
        for r in range(m - 2):
            for c in range(n - 2):
                ok = True
                for i in range(r, r + 3):
                    for j in range(c, c + 3):
                        if i + 1 < r + 3 and abs(image[i][j] - image[i + 1][j]) > threshold:
                            ok = False
                        if j + 1 < c + 3 and abs(image[i][j] - image[i][j + 1]) > threshold:
                            ok = False
                if not ok:
                    continue
                avg = sum(image[i][j] for i in range(r, r + 3) for j in range(c, c + 3)) // 9
                for i in range(r, r + 3):
                    for j in range(c, c + 3):
                        total[i][j] += avg
                        count[i][j] += 1
        return [
            [total[i][j] // count[i][j] if count[i][j] else image[i][j] for j in range(n)]
            for i in range(m)
        ]
