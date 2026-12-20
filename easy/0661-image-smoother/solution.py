from typing import List


class Solution:
    def imageSmoother(self, img: List[List[int]]) -> List[List[int]]:
        m, n = len(img), len(img[0])
        result = [[0] * n for _ in range(m)]
        for i in range(m):
            for j in range(n):
                total = count = 0
                # Average over the up-to-3x3 block of cells that exist around (i, j).
                for r in range(max(0, i - 1), min(m, i + 2)):
                    for c in range(max(0, j - 1), min(n, j + 2)):
                        total += img[r][c]
                        count += 1
                result[i][j] = total // count  # values are non-negative, so // rounds down
        return result
