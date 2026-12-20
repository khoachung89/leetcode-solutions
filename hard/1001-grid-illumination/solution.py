from collections import defaultdict
from typing import List


class Solution:
    def gridIllumination(self, n: int, lamps: List[List[int]], queries: List[List[int]]) -> List[int]:
        on = set()  # cells holding a lit lamp (duplicates in lamps count once)
        rows, cols = defaultdict(int), defaultdict(int)
        diag, anti = defaultdict(int), defaultdict(int)  # keyed by r - c and r + c
        for r, c in lamps:
            if (r, c) in on:
                continue
            on.add((r, c))
            rows[r] += 1
            cols[c] += 1
            diag[r - c] += 1
            anti[r + c] += 1

        ans = []
        for r, c in queries:
            lit = rows[r] > 0 or cols[c] > 0 or diag[r - c] > 0 or anti[r + c] > 0
            ans.append(1 if lit else 0)
            # Switch off every lamp in the 3 x 3 block around the query cell.
            for dr in (-1, 0, 1):
                for dc in (-1, 0, 1):
                    cell = (r + dr, c + dc)
                    if cell in on:
                        on.remove(cell)
                        rr, cc = cell
                        rows[rr] -= 1
                        cols[cc] -= 1
                        diag[rr - cc] -= 1
                        anti[rr + cc] -= 1
        return ans
