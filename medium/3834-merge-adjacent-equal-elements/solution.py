from typing import List


class Solution:
    def mergeAdjacent(self, nums: List[int]) -> List[int]:
        stack = []  # no two neighbours in the stack are ever equal
        for x in nums:
            stack.append(x)
            # the top pair is the leftmost equal pair of the whole array
            while len(stack) >= 2 and stack[-1] == stack[-2]:
                stack.pop()
                stack[-1] *= 2
        return stack
