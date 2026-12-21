from typing import List


class Solution:
    def minDifference(self, nums: List[int]) -> int:
        n = len(nums)
        base = 0              # largest gap between two known neighbours
        lo_v, hi_v = float("inf"), 0  # smallest / largest known value next to a -1
        for i in range(n - 1):
            a, b = nums[i], nums[i + 1]
            if (a == -1) != (b == -1):
                v = max(a, b)
                lo_v, hi_v = min(lo_v, v), max(hi_v, v)
            elif a != -1:
                base = max(base, abs(a - b))
        if hi_v == 0:
            return base  # no known value touches a -1

        # runs of -1: (left known value or None, right known value or None, length)
        runs = []
        i = 0
        while i < n:
            if nums[i] != -1:
                i += 1
                continue
            j = i
            while j < n and nums[j] == -1:
                j += 1
            runs.append((nums[i - 1] if i > 0 else None, nums[j] if j < n else None, j - i))
            i = j

        def feasible(d: int) -> bool:
            x, y = lo_v + d, hi_v - d  # the best pair for a bound d
            for a, b, length in runs:
                if a is None and b is None:
                    continue
                if a is None or b is None:
                    v = a if b is None else b
                    if min(abs(v - x), abs(v - y)) > d:
                        return False
                    continue
                ok = False
                for z1 in (x, y):        # value next to a
                    for z2 in (x, y):    # value next to b
                        if length == 1 and z1 != z2:
                            continue
                        if abs(a - z1) <= d and abs(b - z2) <= d and abs(z1 - z2) <= d:
                            ok = True
                if not ok:
                    return False
            return True

        lo, hi = base, max(base, hi_v - lo_v)
        while lo < hi:
            mid = (lo + hi) // 2
            if feasible(mid):
                hi = mid
            else:
                lo = mid + 1
        return lo
