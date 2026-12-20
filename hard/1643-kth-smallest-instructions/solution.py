from math import comb
from typing import List


class Solution:
    def kthSmallestPath(self, destination: List[int], k: int) -> str:
        v, h = destination  # v = moves down ('V'), h = moves right ('H')
        out = []
        while h > 0 or v > 0:
            if h == 0:
                out.append("V")
                v -= 1
                continue
            # number of paths that start with 'H' from here
            with_h = comb(h - 1 + v, v)
            if k <= with_h:
                out.append("H")
                h -= 1
            else:
                k -= with_h
                out.append("V")
                v -= 1
        return "".join(out)
