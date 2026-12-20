from typing import List


class Solution:
    def findErrorNums(self, nums: List[int]) -> List[int]:
        n = len(nums)
        count = [0] * (n + 1)  # count[v] = how many times v appears
        for v in nums:
            count[v] += 1
        dup = missing = 0
        for v in range(1, n + 1):
            if count[v] == 2:
                dup = v
            elif count[v] == 0:
                missing = v
        return [dup, missing]
