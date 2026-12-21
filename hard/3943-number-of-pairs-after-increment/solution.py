from collections import Counter
from math import isqrt
from typing import List


class Solution:
    def numberOfPairs(self, nums1: List[int], nums2: List[int], queries: List[List[int]]) -> List[int]:
        n = len(nums2)
        size = max(1, isqrt(n))  # block size ~ sqrt(n)
        blocks = (n + size - 1) // size
        arr = nums2[:]  # stored values; the true value is arr[i] + lazy[block]
        lazy = [0] * blocks
        cnt = [Counter(arr[b * size:(b + 1) * size]) for b in range(blocks)]
        need = list(Counter(nums1).items())  # at most 5 distinct (value, multiplicity)

        def add_one(i: int, val: int) -> None:
            c = cnt[i // size]
            old = arr[i]
            c[old] -= 1
            if c[old] == 0:
                del c[old]
            arr[i] = old + val
            c[old + val] += 1

        ans = []
        for q in queries:
            if q[0] == 1:
                _, x, y, val = q
                bx, by = x // size, y // size
                if bx == by:
                    for i in range(x, y + 1):
                        add_one(i, val)
                    continue
                for i in range(x, (bx + 1) * size):  # partial left block
                    add_one(i, val)
                for b in range(bx + 1, by):  # whole blocks: just the lazy tag
                    lazy[b] += val
                for i in range(by * size, y + 1):  # partial right block
                    add_one(i, val)
            else:
                tot = q[1]
                total = 0
                for b in range(blocks):
                    c, base = cnt[b], tot - lazy[b]
                    for a, w in need:  # nums2[k] must equal tot - a
                        total += w * c.get(base - a, 0)
                ans.append(total)
        return ans
