from typing import List


class Solution:
    def numberOfGoodSubarraySplits(self, nums: List[int]) -> int:
        MOD = 10**9 + 7
        ans, prev = 1, -1  # prev: index of the previous 1
        for i, v in enumerate(nums):
            if v == 1:
                if prev >= 0:
                    ans = ans * (i - prev) % MOD  # the cut can go in any of the i - prev gaps
                prev = i
        return ans if prev >= 0 else 0
