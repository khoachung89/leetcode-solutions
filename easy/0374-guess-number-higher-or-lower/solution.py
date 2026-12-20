# The guess API is already defined for you (the test harness provides it as a module global):
# def guess(num: int) -> int:
#     -1 if num is higher than the picked number, 1 if it is lower, 0 if it is the pick


class Solution:
    def guessNumber(self, n: int) -> int:
        lo, hi = 1, n  # the pick is always inside [lo, hi]
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            answer = guess(mid)  # noqa: F821
            if answer == 0:
                return mid
            if answer < 0:
                hi = mid - 1  # mid is too high
            else:
                lo = mid + 1  # mid is too low
        return -1  # unreachable when 1 <= pick <= n
