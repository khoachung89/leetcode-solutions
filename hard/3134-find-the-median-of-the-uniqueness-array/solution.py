from typing import List


class Solution:
    def medianOfUniquenessArray(self, nums: List[int]) -> int:
        n = len(nums)
        total = n * (n + 1) // 2
        need = (total + 1) // 2  # rank of the (lower) median

        def at_most(k: int) -> int:
            """Number of subarrays with at most k distinct values."""
            count = {}
            left = 0
            res = 0
            for right, v in enumerate(nums):
                count[v] = count.get(v, 0) + 1
                while len(count) > k:
                    w = nums[left]
                    count[w] -= 1
                    if count[w] == 0:
                        del count[w]
                    left += 1
                res += right - left + 1
            return res

        lo, hi = 1, len(set(nums))
        while lo < hi:
            mid = (lo + hi) // 2
            if at_most(mid) >= need:
                hi = mid
            else:
                lo = mid + 1
        return lo
