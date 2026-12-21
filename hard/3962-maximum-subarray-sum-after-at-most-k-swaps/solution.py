from typing import List


class Solution:
    def maxSum(self, nums: List[int], k: int) -> int:
        n = len(nums)
        order = sorted(range(n), key=lambda i: (nums[i], i))
        rank = [0] * n
        for rk, i in enumerate(order):
            rank[i] = rk
        sv = [nums[i] for i in order]          # values by rank
        G = [0] * (n + 1)                      # prefix sums of values by rank
        for i in range(n):
            G[i + 1] = G[i] + sv[i]
        LOG = 1
        while LOG * 2 <= n:
            LOG *= 2

        best = None
        for i in range(n):
            bc = [0] * (n + 1)   # Fenwick tree over ranks: count inside the window
            bs = [0] * (n + 1)   # Fenwick tree over ranks: sum inside the window
            total = 0

            def prefix(p):       # (count, sum) of inside ranks < p
                c = s = 0
                while p > 0:
                    c += bc[p]
                    s += bs[p]
                    p -= p & -p
                return c, s

            def smallest_inside(t):   # sum of the t smallest inside values
                pos = c = s = 0
                step = LOG
                while step:
                    nxt = pos + step
                    if nxt <= n and c + bc[nxt] <= t:
                        pos = nxt
                        c += bc[nxt]
                        s += bs[nxt]
                    step >>= 1
                return s

            def smallest_outside(q):  # sum of the q smallest outside values
                pos = c = s = 0
                step = LOG
                while step:
                    nxt = pos + step
                    if nxt <= n and c + (step - bc[nxt]) <= q:
                        pos = nxt
                        c += step - bc[nxt]
                        s += (G[nxt] - G[nxt - step]) - bs[nxt]
                    step >>= 1
                return s

            for j in range(i, n):
                p = rank[j] + 1
                while p <= n:
                    bc[p] += 1
                    bs[p] += nums[j]
                    p += p & -p
                total += nums[j]
                L = j - i + 1
                gain = 0
                if k > 0 and L < n:
                    p0 = n - L
                    a0, _ = prefix(p0)          # inside ranks < p0
                    a1, _ = prefix(p0 + 1)
                    b1 = (n - p0 - 1) - (L - a1)  # outside ranks >= p0 + 1
                    t = min(k, max(a0, b1))
                    if t > 0:
                        out_cnt = n - L
                        out_sum = G[n] - total
                        largest_out = out_sum - smallest_outside(out_cnt - t)
                        gain = largest_out - smallest_inside(t)
                cand = total + gain
                if best is None or cand > best:
                    best = cand
        return best
