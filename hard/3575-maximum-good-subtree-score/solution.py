from typing import List

MOD = 10**9 + 7
FULL = 1023  # one bit per decimal digit


class Solution:
    def goodSubtreeSum(self, vals: List[int], par: List[int]) -> int:
        n = len(vals)
        children = [[] for _ in range(n)]
        for i in range(1, n):
            children[par[i]].append(i)
        order = [0]  # BFS order: every parent comes before its children
        for u in order:
            order.extend(children[u])

        def digit_mask(v):
            mask = 0
            while v:
                bit = 1 << (v % 10)
                if mask & bit:
                    return -1  # a digit repeats inside the number itself
                mask |= bit
                v //= 10
            return mask

        def merge(a, b):
            # best[m] = largest sum whose digits are exactly m (-1 = impossible)
            if sum(x >= 0 for x in a) > sum(x >= 0 for x in b):
                a, b = b, a
            res = b[:]
            for m1 in range(FULL + 1):
                if a[m1] < 0:
                    continue
                comp = FULL ^ m1
                s = comp
                while True:  # every s that shares no digit with m1
                    if b[s] >= 0 and a[m1] + b[s] > res[m1 | s]:
                        res[m1 | s] = a[m1] + b[s]
                    if s == 0:
                        break
                    s = (s - 1) & comp
            return res

        dp = [None] * n
        total = 0
        for u in reversed(order):
            cur = [-1] * (FULL + 1)
            cur[0] = 0
            m = digit_mask(vals[u])
            if m > 0:
                cur[m] = vals[u]
            for v in children[u]:
                cur = merge(cur, dp[v])
                dp[v] = None
            dp[u] = cur
            total += max(cur)
        return total % MOD
