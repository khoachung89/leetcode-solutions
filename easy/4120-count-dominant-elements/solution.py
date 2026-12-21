from typing import List


class Solution:
    def countDominantElements(self, nums: List[int]) -> int:
        n = len(nums)
        count = 0
        for i in range(n):
            neighbours = []
            if i > 0:
                neighbours.append(nums[i - 1])
            if i + 1 < n:
                neighbours.append(nums[i + 1])
            # x >= sum / len  <=>  x * len >= sum (no fractions needed)
            if nums[i] * len(neighbours) >= sum(neighbours):
                count += 1
        return count
