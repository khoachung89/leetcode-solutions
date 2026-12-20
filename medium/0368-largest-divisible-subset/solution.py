from typing import List


class Solution:
    def largestDivisibleSubset(self, nums: List[int]) -> List[int]:
        nums = sorted(nums)
        n = len(nums)
        size = [1] * n  # size[i]: longest divisible chain ending at nums[i]
        prev = [-1] * n  # previous index in that chain
        best = 0
        for i in range(n):
            for j in range(i):
                if nums[i] % nums[j] == 0 and size[j] + 1 > size[i]:
                    size[i] = size[j] + 1
                    prev[i] = j
            if size[i] > size[best]:
                best = i
        result = []
        i = best
        while i != -1:
            result.append(nums[i])
            i = prev[i]
        result.reverse()
        return result
