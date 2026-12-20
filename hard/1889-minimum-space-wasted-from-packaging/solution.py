from bisect import bisect_right
from typing import List


class Solution:
    def minWastedSpace(self, packages: List[int], boxes: List[List[int]]) -> int:
        MOD = 10**9 + 7
        packages.sort()
        n = len(packages)
        total_packages = sum(packages)
        best = -1
        for supplier in boxes:
            supplier.sort()
            if supplier[-1] < packages[-1]:
                continue  # this supplier cannot fit the largest package
            space = 0  # total size of all boxes used
            start = 0  # first package not yet boxed
            for b in supplier:
                end = bisect_right(packages, b, start)
                space += (end - start) * b
                start = end
                if start == n:
                    break
            if best == -1 or space < best:
                best = space
        return -1 if best == -1 else (best - total_packages) % MOD
