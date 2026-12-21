from collections import defaultdict
from typing import List


class Solution:
    def countStableSubarrays(self, nums: List[int]) -> int:
        n = len(nums)
        pre = [0] * (n + 1)
        for i, x in enumerate(nums):
            pre[i + 1] = pre[i] + x
        # sum(nums[l+1..r-1]) = pre[r] - pre[l+1]; need it to equal nums[l] == nums[r]
        seen = defaultdict(int)
        count = 0
        for r in range(2, n):
            l = r - 2
            seen[(nums[l], pre[l + 1] + nums[l])] += 1
            count += seen.get((nums[r], pre[r]), 0)
        return count
