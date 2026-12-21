from collections import deque
from typing import List


class Solution:
    def maximumSum(self, nums: List[int], m: int, l: int, r: int) -> int:
        n = len(nums)
        P = [0] * (n + 1)
        for i, x in enumerate(nums):
            P[i + 1] = P[i] + x

        # Best single subarray with length in [l, r].
        best_one = None
        dq = deque()
        for i in range(l, n + 1):
            t = i - l
            while dq and P[dq[-1]] >= P[t]:
                dq.pop()
            dq.append(t)
            while dq[0] < i - r:
                dq.popleft()
            s = P[i] - P[dq[0]]
            best_one = s if best_one is None else max(best_one, s)
        if best_one <= 0:
            return best_one

        def run(lam: int):
            """Max of (sum - lam * count) over any set of subarrays; ties -> fewer subarrays."""
            val = [0] * (n + 1)
            cnt = [0] * (n + 1)
            dq = deque()
            for i in range(1, n + 1):
                val[i], cnt[i] = val[i - 1], cnt[i - 1]
                t = i - l
                if t >= 0:
                    key, c = val[t] - P[t], cnt[t]
                    while dq:
                        b = dq[-1]
                        kb = val[b] - P[b]
                        if kb < key or (kb == key and cnt[b] >= c):
                            dq.pop()
                        else:
                            break
                    dq.append(t)
                while dq and dq[0] < i - r:
                    dq.popleft()
                if dq:
                    b = dq[0]
                    v, c = val[b] - P[b] + P[i] - lam, cnt[b] + 1
                    if v > val[i] or (v == val[i] and c < cnt[i]):
                        val[i], cnt[i] = v, c
            return val[n], cnt[n]

        v, c = run(0)
        if c <= m:
            return v
        lo, hi = 0, best_one  # with lam = best_one no subarray gains anything
        while lo < hi:
            mid = (lo + hi) // 2
            if run(mid)[1] <= m:
                hi = mid
            else:
                lo = mid + 1
        v, _ = run(lo)
        return v + lo * m
