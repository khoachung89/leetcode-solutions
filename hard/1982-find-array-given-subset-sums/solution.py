from collections import Counter
from typing import List


class Solution:
    def recoverArray(self, n: int, sums: List[int]) -> List[int]:
        sums = sorted(sums)
        ans = []
        for _ in range(n):
            d = sums[1] - sums[0]  # |x| for some element x: the gap between the two smallest sums
            without, with_, pending = [], [], Counter()
            for s in sums:  # pair each sum s with s + d, smallest first
                if pending[s]:
                    pending[s] -= 1
                    with_.append(s)
                else:
                    without.append(s)
                    pending[s + d] += 1
            # the half holding 0 (the empty subset) is the subset sums of the other elements
            if 0 in without:
                ans.append(d)
                sums = without
            else:
                ans.append(-d)
                sums = with_
        return ans
