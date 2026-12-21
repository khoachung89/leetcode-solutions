from typing import List


class Solution:
    def minSizeSubarray(self, nums: List[int], target: int) -> int:
        n = len(nums)
        total = sum(nums)
        full, rem = divmod(target, total)  # whole copies, then a remainder
        if rem == 0:
            return full * n
        # shortest window with sum rem in nums + nums (positive values -> sliding window)
        best = float("inf")
        left = 0
        s = 0
        for right in range(2 * n):
            s += nums[right % n]
            while s > rem:
                s -= nums[left % n]
                left += 1
            if s == rem:
                best = min(best, right - left + 1)
        return -1 if best == float("inf") else full * n + best
