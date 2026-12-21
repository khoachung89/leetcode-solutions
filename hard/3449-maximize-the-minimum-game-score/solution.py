from typing import List


class Solution:
    def maxScore(self, points: List[int], m: int) -> int:
        n = len(points)

        def can(low: int) -> bool:
            moves = m
            carry = 0  # visits index i already got from the back-and-forth at i - 1
            for i, p in enumerate(points):
                need = (low + p - 1) // p - carry
                if i == n - 1 and need <= 0:
                    break  # the last index is already covered, no need to step on it
                need = max(need, 1)  # we must step onto i to move on
                moves -= 2 * need - 1  # step in once, then need - 1 trips i -> i+1 -> i
                if moves < 0:
                    return False
                carry = need - 1
            return True

        lo, hi = 0, (m + 1) // 2 * min(points)
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if can(mid):
                lo = mid
            else:
                hi = mid - 1
        return lo
