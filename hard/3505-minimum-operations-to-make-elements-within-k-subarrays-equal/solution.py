from typing import List


class Solution:
    def minOperations(self, nums: List[int], x: int, k: int) -> int:
        n = len(nums)
        vals = sorted(set(nums))
        rank = {v: i + 1 for i, v in enumerate(vals)}
        size = len(vals)
        cnt = [0] * (size + 1)  # Fenwick tree of counts
        sm = [0] * (size + 1)   # Fenwick tree of sums

        def update(i: int, c: int, v: int) -> None:
            while i <= size:
                cnt[i] += c
                sm[i] += v
                i += i & -i

        def prefix(i: int):
            c = s = 0
            while i > 0:
                c += cnt[i]
                s += sm[i]
                i -= i & -i
            return c, s

        top = 1
        while top * 2 <= size:
            top *= 2

        def kth(need: int) -> int:
            # smallest rank whose prefix count reaches need
            pos = 0
            step = top
            while step:
                if pos + step <= size and cnt[pos + step] < need:
                    pos += step
                    need -= cnt[pos]
                step >>= 1
            return pos + 1

        # cost[i]: operations to make nums[i .. i + x - 1] equal (to its median)
        cost = [0] * (n - x + 1)
        total = 0
        half = (x + 1) // 2
        for i, v in enumerate(nums):
            update(rank[v], 1, v)
            total += v
            if i >= x:
                old = nums[i - x]
                update(rank[old], -1, -old)
                total -= old
            if i >= x - 1:
                r = kth(half)
                med = vals[r - 1]
                c1, s1 = prefix(r)
                cost[i - x + 1] = med * c1 - s1 + (total - s1) - med * (x - c1)

        INF = float("inf")
        # prev[i]: best cost of j - 1 windows inside the first i elements
        prev = [0] * (n + 1)
        for _ in range(k):
            cur = [INF] * (n + 1)
            for i in range(x, n + 1):
                take = prev[i - x] + cost[i - x]
                cur[i] = cur[i - 1] if cur[i - 1] < take else take
            prev = cur
        return prev[n]
