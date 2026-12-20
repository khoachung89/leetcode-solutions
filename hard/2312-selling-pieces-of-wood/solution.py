from typing import List


class Solution:
    def sellingWood(self, m: int, n: int, prices: List[List[int]]) -> int:
        # best[h][w] = most money from an h x w piece (pieces cannot be rotated)
        best = [[0] * (n + 1) for _ in range(m + 1)]
        for h, w, p in prices:
            best[h][w] = max(best[h][w], p)
        for h in range(1, m + 1):
            row = best[h]
            for w in range(1, n + 1):
                v = row[w]
                # vertical cuts: widths k and w - k (only up to half, the rest is symmetric)
                for k in range(1, w // 2 + 1):
                    s = row[k] + row[w - k]
                    if s > v:
                        v = s
                # horizontal cuts: heights k and h - k
                for k in range(1, h // 2 + 1):
                    s = best[k][w] + best[h - k][w]
                    if s > v:
                        v = s
                row[w] = v
        return best[m][n]
