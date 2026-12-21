from typing import List


class Solution:
    def popcountDepth(self, nums: List[int], queries: List[List[int]]) -> List[int]:
        def depth(x: int) -> int:
            d = 0
            while x != 1:
                x = bin(x).count("1")
                d += 1
            return d

        n = len(nums)
        D = 6  # depths 0..5 are possible for x <= 10^15
        trees = [[0] * (n + 1) for _ in range(D)]

        def add(t, i, delta):
            i += 1
            while i <= n:
                t[i] += delta
                i += i & -i

        def prefix(t, i):
            s = 0
            while i > 0:
                s += t[i]
                i -= i & -i
            return s

        cur = [depth(x) for x in nums]
        for i, d in enumerate(cur):
            add(trees[d], i, 1)

        out = []
        for q in queries:
            if q[0] == 1:
                l, r, kk = q[1], q[2], q[3]
                if kk >= D:
                    out.append(0)
                else:
                    t = trees[kk]
                    out.append(prefix(t, r + 1) - prefix(t, l))
            else:
                idx, val = q[1], q[2]
                d = depth(val)
                if d != cur[idx]:
                    add(trees[cur[idx]], idx, -1)
                    add(trees[d], idx, 1)
                    cur[idx] = d
        return out
