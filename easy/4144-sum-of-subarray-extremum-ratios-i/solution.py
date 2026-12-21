from typing import List


class Solution:
    def extremumRatioSum(self, nums: List[int]) -> float:
        total = 0.0
        n = len(nums)
        for i in range(n):
            mx = mn = nums[i]
            for j in range(i, n):  # extend the subarray one element at a time
                if nums[j] > mx:
                    mx = nums[j]
                if nums[j] < mn:
                    mn = nums[j]
                total += mx / mn
        return total
