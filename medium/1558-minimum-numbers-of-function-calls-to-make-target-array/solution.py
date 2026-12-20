from typing import List


class Solution:
    def minOperations(self, nums: List[int]) -> int:
        increments = 0  # one +1 call per set bit, done per element
        highest = 0     # largest bit length; doublings are shared by all elements
        for x in nums:
            increments += bin(x).count("1")
            highest = max(highest, x.bit_length())
        return increments + max(highest - 1, 0)
