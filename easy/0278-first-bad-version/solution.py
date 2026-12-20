# The isBadVersion API is already defined for you (the test harness provides it as a module global):
# def isBadVersion(version: int) -> bool:


class Solution:
    def firstBadVersion(self, n: int) -> int:
        lo, hi = 1, n  # the first bad version is always inside [lo, hi]
        while lo < hi:
            mid = lo + (hi - lo) // 2
            if isBadVersion(mid):  # noqa: F821
                hi = mid  # mid may be the first bad one
            else:
                lo = mid + 1  # everything up to mid is good
        return lo
