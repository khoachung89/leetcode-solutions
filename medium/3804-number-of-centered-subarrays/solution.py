from typing import List


class Solution:
    def centeredSubarrays(self, nums: List[int]) -> int:
        n = len(nums)
        count = 0
        for i in range(n):
            values = set()
            total = 0
            for j in range(i, n):
                values.add(nums[j])
                total += nums[j]
                if total in values:
                    count += 1
        return count
