from typing import List


class Solution:
    def countRangeSum(self, nums: List[int], lower: int, upper: int) -> int:
        pre = [0]
        for x in nums:
            pre.append(pre[-1] + x)

        def sort_count(lo: int, hi: int) -> int:
            # Count pairs i < j in pre[lo:hi] with lower <= pre[j] - pre[i] <= upper,
            # and leave pre[lo:hi] sorted.
            if hi - lo <= 1:
                return 0
            mid = (lo + hi) // 2
            count = sort_count(lo, mid) + sort_count(mid, hi)
            a = b = mid
            for i in range(lo, mid):  # left half is sorted, so a and b only move right
                while a < hi and pre[a] - pre[i] < lower:
                    a += 1
                while b < hi and pre[b] - pre[i] <= upper:
                    b += 1
                count += b - a
            pre[lo:hi] = sorted(pre[lo:hi])  # merge of two sorted runs (Timsort does it in linear time)
            return count

        return sort_count(0, len(pre))
