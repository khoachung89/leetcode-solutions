from collections import Counter
from typing import List


class Solution:
    def specialTriplets(self, nums: List[int]) -> int:
        MOD = 10**9 + 7
        right = Counter(nums)
        left = Counter()
        ans = 0
        for x in nums:
            right[x] -= 1  # x is now the middle element
            ans += left[2 * x] * right[2 * x]
            left[x] += 1
        return ans % MOD
