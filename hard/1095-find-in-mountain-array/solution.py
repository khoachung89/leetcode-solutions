# This is MountainArray's API interface (the test harness passes one in, as LeetCode does):
# class MountainArray:
#     def get(self, index: int) -> int: ...   # at most 100 calls
#     def length(self) -> int: ...


class Solution:
    def findInMountainArray(self, target: int, mountainArr: "MountainArray") -> int:  # noqa: F821
        n = mountainArr.length()
        # 1. the peak: first index whose next element is smaller
        lo, hi = 0, n - 1
        while lo < hi:
            mid = (lo + hi) // 2
            if mountainArr.get(mid) < mountainArr.get(mid + 1):
                lo = mid + 1  # still climbing: the peak is to the right
            else:
                hi = mid
        peak = lo

        def search(lo: int, hi: int, rising: bool) -> int:
            while lo <= hi:
                mid = (lo + hi) // 2
                v = mountainArr.get(mid)
                if v == target:
                    return mid
                if (v < target) == rising:
                    lo = mid + 1
                else:
                    hi = mid - 1
            return -1

        # 2. the rising side first, because it holds the smaller index
        i = search(0, peak, True)
        return i if i != -1 else search(peak + 1, n - 1, False)
