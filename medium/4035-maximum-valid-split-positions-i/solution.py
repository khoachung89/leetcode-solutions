from math import gcd
from typing import List


class Solution:
    def maxValidSplits(self, nums: List[int]) -> int:
        def score(arr: List[int]) -> int:
            m = len(arr)
            suf = [0] * (m + 1)
            for i in range(m - 1, -1, -1):
                suf[i] = gcd(arr[i], suf[i + 1])
            cnt, pre = 0, 0
            for i in range(m - 1):
                pre = gcd(pre, arr[i])
                if pre == suf[i + 1]:
                    cnt += 1
            return cnt

        best = score(nums)
        for j in range(len(nums)):
            best = max(best, score(nums[:j] + nums[j + 1:]))
        return best
