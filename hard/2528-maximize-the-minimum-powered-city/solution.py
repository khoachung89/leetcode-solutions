from typing import List


class Solution:
    def maxPower(self, stations: List[int], r: int, k: int) -> int:
        n = len(stations)
        prefix = [0] * (n + 1)
        for i, s in enumerate(stations):
            prefix[i + 1] = prefix[i] + s
        # power[i] = stations within distance r of city i
        power = [prefix[min(n, i + r + 1)] - prefix[max(0, i - r)] for i in range(n)]

        def can(target: int) -> bool:
            extra = [0] * (n + 1)  # difference array of the stations we add
            added = 0  # added stations that reach the current city
            left = k
            for i in range(n):
                added += extra[i]
                need = target - power[i] - added
                if need > 0:
                    if need > left:
                        return False
                    left -= need
                    added += need
                    # Place them as far right as possible: at i + r, covering i .. i + 2r.
                    end = min(n, i + 2 * r + 1)
                    extra[end] -= need
            return True

        lo, hi = min(power), min(power) + k
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if can(mid):
                lo = mid
            else:
                hi = mid - 1
        return lo
