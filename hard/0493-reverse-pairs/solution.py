from typing import List


class Solution:
    def reversePairs(self, nums: List[int]) -> int:
        a = nums[:]
        buf = [0] * len(a)

        def sort_count(lo: int, hi: int) -> int:  # sorts a[lo:hi], returns pairs inside
            if hi - lo <= 1:
                return 0
            mid = (lo + hi) // 2
            count = sort_count(lo, mid) + sort_count(mid, hi)
            j = mid
            for i in range(lo, mid):  # both halves sorted: j only moves forward
                while j < hi and a[i] > 2 * a[j]:
                    j += 1
                count += j - mid
            # standard merge
            i, j, k = lo, mid, lo
            while i < mid or j < hi:
                if j >= hi or (i < mid and a[i] <= a[j]):
                    buf[k] = a[i]
                    i += 1
                else:
                    buf[k] = a[j]
                    j += 1
                k += 1
            a[lo:hi] = buf[lo:hi]
            return count

        return sort_count(0, len(a))
