from typing import List


class Solution:
    def findSmallestInteger(self, nums: List[int], value: int) -> int:
        count = [0] * value
        for x in nums:
            count[x % value] += 1
        m = 0
        while count[m % value] > 0:
            count[m % value] -= 1
            m += 1
        return m
