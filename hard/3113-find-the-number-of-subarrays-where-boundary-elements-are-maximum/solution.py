from typing import List


class Solution:
    def numberOfSubarrays(self, nums: List[int]) -> int:
        stack = []  # [value, count], values strictly decreasing from bottom to top
        total = 0
        for x in nums:
            # smaller values can never be a left boundary for x or anything after it
            while stack and stack[-1][0] < x:
                stack.pop()
            if stack and stack[-1][0] == x:
                stack[-1][1] += 1
            else:
                stack.append([x, 1])
            # x pairs with every equal value still visible, itself included
            total += stack[-1][1]
        return total
