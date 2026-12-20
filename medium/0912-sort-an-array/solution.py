from typing import List


class Solution:
    def sortArray(self, nums: List[int]) -> List[int]:
        a = list(nums)
        buf = [0] * len(a)  # one shared scratch buffer for every merge

        def sort(lo: int, hi: int) -> None:  # sorts a[lo:hi]
            if hi - lo <= 1:
                return
            mid = (lo + hi) // 2
            sort(lo, mid)
            sort(mid, hi)
            i, j, k = lo, mid, lo
            while i < mid and j < hi:
                if a[i] <= a[j]:  # <= keeps the merge stable
                    buf[k] = a[i]
                    i += 1
                else:
                    buf[k] = a[j]
                    j += 1
                k += 1
            while i < mid:
                buf[k] = a[i]
                i += 1
                k += 1
            while j < hi:
                buf[k] = a[j]
                j += 1
                k += 1
            a[lo:hi] = buf[lo:hi]

        sort(0, len(a))
        return a
