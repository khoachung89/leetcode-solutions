from collections import Counter
from typing import List


class Solution:
    def canDistribute(self, nums: List[int], quantity: List[int]) -> bool:
        m = len(quantity)
        full = (1 << m) - 1
        # need[mask] = total quantity of the customers in mask
        need = [0] * (1 << m)
        for mask in range(1, 1 << m):
            low = mask & -mask
            need[mask] = need[mask ^ low] + quantity[low.bit_length() - 1]

        # only the m largest counts can matter (each customer uses one value)
        counts = sorted(Counter(nums).values(), reverse=True)[:m]

        # ok[mask]: the customers in mask can be served by the counts used so far
        ok = [False] * (1 << m)
        ok[0] = True
        for c in counts:
            new_ok = ok[:]
            for mask in range(1, 1 << m):
                if new_ok[mask]:
                    continue
                sub = mask
                while sub:  # give the customers in sub to this value
                    if need[sub] <= c and ok[mask ^ sub]:
                        new_ok[mask] = True
                        break
                    sub = (sub - 1) & mask
            ok = new_ok
            if ok[full]:
                return True
        return ok[full]
