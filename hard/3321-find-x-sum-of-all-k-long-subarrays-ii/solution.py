from typing import List


class Solution:
    def findXSum(self, nums: List[int], k: int, x: int) -> List[int]:
        n = len(nums)
        ranks = {v: r for r, v in enumerate(sorted(set(nums)))}
        m = len(ranks)

        def key(f: int, v: int) -> int:
            # Bigger key = higher priority: more frequent, then larger value.
            return f * m + ranks[v]

        # Pass 1: collect every (frequency, value) pair that will ever be present.
        freq: dict = {}
        keys = set()

        def bump(v: int, d: int) -> None:
            f = freq.get(v, 0) + d
            freq[v] = f
            if f > 0:
                keys.add(key(f, v))

        for i in range(n):
            bump(nums[i], 1)
            if i >= k:
                bump(nums[i - k], -1)
        order = sorted(keys, reverse=True)  # position 1 = highest priority
        pos = {kk: i + 1 for i, kk in enumerate(order)}
        size = len(order)
        cnt = [0] * (size + 1)
        sm = [0] * (size + 1)

        def update(p: int, dc: int, ds: int) -> None:
            while p <= size:
                cnt[p] += dc
                sm[p] += ds
                p += p & -p

        LOG = size.bit_length()

        def prefix_sum(p: int) -> int:
            s = 0
            while p > 0:
                s += sm[p]
                p -= p & -p
            return s

        def top_sum(x: int) -> int:
            # Fenwick descent: the longest prefix of positions holding fewer than x pairs.
            p, c = 0, 0
            for b in range(LOG, -1, -1):
                q = p + (1 << b)
                if q <= size and c + cnt[q] < x:
                    p = q
                    c += cnt[q]
            # Position p + 1 holds the x-th pair (or the window has fewer than x values).
            return prefix_sum(min(p + 1, size))

        # Pass 2: slide the window again, now keeping the Fenwick tree in sync.
        freq = {}

        def change(v: int, d: int) -> None:
            f = freq.get(v, 0)
            if f > 0:
                update(pos[key(f, v)], -1, -f * v)
            f += d
            freq[v] = f
            if f > 0:
                update(pos[key(f, v)], 1, f * v)

        res = []
        for i in range(n):
            change(nums[i], 1)
            if i >= k:
                change(nums[i - k], -1)
            if i >= k - 1:
                res.append(top_sum(x))
        return res
