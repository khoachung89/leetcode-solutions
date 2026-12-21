from typing import List

CAP = 10**15  # above any possible left sum (at most 10^5 * 10^9 = 10^14)


class Solution:
    def smallestBalancedIndex(self, nums: List[int]) -> int:
        n = len(nums)
        # suffix[i] = product of nums[i:], clamped to CAP + 1 once it is too large to matter.
        suffix = [1] * (n + 1)
        for i in range(n - 1, -1, -1):
            if suffix[i + 1] > CAP // nums[i]:
                suffix[i] = CAP + 1
            else:
                suffix[i] = suffix[i + 1] * nums[i]
        left = 0
        for i in range(n):
            if left == suffix[i + 1]:
                return i
            left += nums[i]
        return -1
