from math import gcd
from typing import List


class Solution:
    def minStable(self, nums: List[int], maxC: int) -> int:
        n = len(nums)
        # sparse table: table[k][i] = gcd of nums[i .. i + 2^k - 1]
        table = [nums[:]]
        k = 1
        while (1 << k) <= n:
            prev = table[-1]
            half = 1 << (k - 1)
            table.append([gcd(prev[i], prev[i + half]) for i in range(n - (1 << k) + 1)])
            k += 1

        def changes_needed(length: int) -> int:
            # Greedy stabbing: every window of `length` with gcd >= 2 must hold a
            # changed element; change the window's last element to 1.
            lv = length.bit_length() - 1
            row = table[lv]
            span = 1 << lv
            last = -1  # index of the most recent change
            cnt = 0
            for r in range(length - 1, n):
                l = r - length + 1
                if l > last and gcd(row[l], row[r - span + 1]) >= 2:
                    cnt += 1
                    last = r
                    if cnt > maxC:
                        break
            return cnt

        # smallest answer L such that all windows of length L + 1 can be broken
        lo, hi = 0, n
        while lo < hi:
            mid = (lo + hi) // 2
            if changes_needed(mid + 1) <= maxC:
                hi = mid
            else:
                lo = mid + 1
        return lo
