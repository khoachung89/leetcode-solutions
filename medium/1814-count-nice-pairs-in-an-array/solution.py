from typing import List


class Solution:
    def countNicePairs(self, nums: List[int]) -> int:
        MOD = 10**9 + 7
        seen = {}  # x - rev(x) -> how many so far
        ans = 0
        for x in nums:
            key = x - int(str(x)[::-1])
            c = seen.get(key, 0)
            ans += c
            seen[key] = c + 1
        return ans % MOD
