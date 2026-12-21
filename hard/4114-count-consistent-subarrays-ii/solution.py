from typing import List


class Solution:
    def countConsistent(self, nums: List[int]) -> int:
        # A subarray is consistent exactly when its AND value occurs in it.
        last = {}    # value -> last index seen so far
        groups = []  # (and value, smallest left end), left ends decreasing
        total = 0
        for r, x in enumerate(nums):
            last[x] = r
            new = [(x, r)]
            for v, s in groups:
                nv = v & x
                if nv == new[-1][0]:
                    new[-1] = (nv, s)
                else:
                    new.append((nv, s))
            groups = new
            hi = r
            for v, lo in groups:
                # left ends lo..hi give AND v; v must occur at an index >= l.
                p = last.get(v, -1)
                top = hi if p > hi else p
                if top >= lo:
                    total += top - lo + 1
                hi = lo - 1
        return total
