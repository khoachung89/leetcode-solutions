from typing import List


class Solution:
    def minimumCost(self, nums: List[int], k: int) -> int:
        MOD = 10**9 + 7
        # Before element i we need k * (1 + ops) >= nums[0] + ... + nums[i]. Prefix sums only grow,
        # so the whole run needs exactly ceil(total / k) - 1 operations, costing 1 + 2 + ... + t.
        total = sum(nums)
        t = (total + k - 1) // k - 1
        return t * (t + 1) // 2 % MOD
