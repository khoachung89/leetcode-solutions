from typing import List


class Solution:
    def maxValue(self, nums: List[int]) -> List[int]:
        n = len(nums)
        pre = [0] * n  # pre[i]: max of nums[0..i]
        m = nums[0]
        for i, x in enumerate(nums):
            if x > m:
                m = x
            pre[i] = m
        ans = [0] * n
        ans[n - 1] = pre[n - 1]
        suf = nums[n - 1]  # min of nums[i+1..n-1]
        for i in range(n - 2, -1, -1):
            # the prefix 0..i can reach the suffix i+1.. iff its max beats the suffix min
            ans[i] = ans[i + 1] if pre[i] > suf else pre[i]
            if nums[i] < suf:
                suf = nums[i]
        return ans
