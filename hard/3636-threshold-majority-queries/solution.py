from math import isqrt
from typing import List


class Solution:
    def subarrayMajority(self, nums: List[int], queries: List[List[int]]) -> List[int]:
        n = len(nums)
        # compress values; ids are ordered like the values, so a smaller id is a smaller value
        vals = sorted(set(nums))
        rank = {v: i for i, v in enumerate(vals)}
        a = [rank[x] for x in nums]
        cnt = [0] * len(vals)
        size = max(1, isqrt(n))
        ans = [-1] * len(queries)

        def better(c, v, bc, bv):
            return c > bc or (c == bc and v < bv)

        groups = {}
        for qi, (l, r, t) in enumerate(queries):
            if l // size == r // size:
                # short query: count directly
                bc, bv = 0, -1
                for i in range(l, r + 1):
                    cnt[a[i]] += 1
                    if better(cnt[a[i]], a[i], bc, bv):
                        bc, bv = cnt[a[i]], a[i]
                for i in range(l, r + 1):
                    cnt[a[i]] -= 1
                ans[qi] = vals[bv] if bc >= t else -1
            else:
                groups.setdefault(l // size, []).append(qi)

        # rollback Mo: queries sharing a left block, sorted by right end
        for b, qs in groups.items():
            qs.sort(key=lambda q: queries[q][1])
            block_end = min(n, (b + 1) * size)  # first index after the block
            r = block_end - 1
            bc, bv = 0, -1
            for qi in qs:
                l, qr, t = queries[qi]
                while r < qr:
                    r += 1
                    x = a[r]
                    cnt[x] += 1
                    if better(cnt[x], x, bc, bv):
                        bc, bv = cnt[x], x
                # add the left part temporarily
                sc, sv = bc, bv
                for i in range(l, block_end):
                    x = a[i]
                    cnt[x] += 1
                    if better(cnt[x], x, sc, sv):
                        sc, sv = cnt[x], x
                ans[qi] = vals[sv] if sc >= t else -1
                for i in range(l, block_end):
                    cnt[a[i]] -= 1
            for i in range(block_end, r + 1):
                cnt[a[i]] -= 1
        return ans
