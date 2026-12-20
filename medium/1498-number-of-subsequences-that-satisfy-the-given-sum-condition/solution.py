from typing import List


class Solution:
    def numSubseq(self, nums: List[int], target: int) -> int:
        MOD = 10**9 + 7
        nums.sort()
        n = len(nums)
        pow2 = [1] * n
        for i in range(1, n):
            pow2[i] = pow2[i - 1] * 2 % MOD
        left, right, ans = 0, n - 1, 0
        while left <= right:
            if nums[left] + nums[right] <= target:
                # nums[left] is the minimum; any subset of (left, right] may join it.
                ans = (ans + pow2[right - left]) % MOD
                left += 1
            else:
                right -= 1
        return ans
