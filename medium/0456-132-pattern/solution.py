from typing import List


class Solution:
    def find132pattern(self, nums: List[int]) -> bool:
        # Scan from the right. `third` is the best "2" found so far: the largest value that has a
        # larger value (a "3") to its left. The stack keeps "3" candidates in decreasing order.
        third = float("-inf")
        stack = []
        for x in reversed(nums):
            if x < third:
                return True  # x is a "1" smaller than a valid "2"
            while stack and stack[-1] < x:
                third = stack.pop()  # x can be the "3" for every smaller value to its right
            stack.append(x)
        return False
