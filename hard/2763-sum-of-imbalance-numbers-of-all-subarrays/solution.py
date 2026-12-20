from typing import List


class Solution:
    def sumImbalanceNumbers(self, nums: List[int]) -> int:
        n = len(nums)
        ans = 0
        for i in range(n):
            seen = [False] * (n + 2)  # values are in 1..n
            groups = 0  # runs of consecutive values present in nums[i..j]
            for j in range(i, n):
                x = nums[j]
                if not seen[x]:
                    seen[x] = True
                    groups += 1
                    if seen[x - 1]:
                        groups -= 1  # x joins the run below it
                    if seen[x + 1]:
                        groups -= 1  # x joins the run above it
                ans += groups - 1  # imbalance = gaps between runs
        return ans
