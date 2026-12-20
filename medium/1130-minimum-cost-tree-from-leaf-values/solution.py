from typing import List


class Solution:
    def mctFromLeafValues(self, arr: List[int]) -> int:
        # Greedy with a decreasing stack: each leaf is removed (merged away) by the
        # smaller of its nearest larger-or-equal neighbours, paying leaf * neighbour.
        cost = 0
        stack = [float("inf")]  # sentinel: a "neighbour" that is never chosen
        for a in arr:
            while stack[-1] <= a:
                mid = stack.pop()
                cost += mid * min(stack[-1], a)
            stack.append(a)
        # What is left is decreasing; each one merges with its left neighbour.
        while len(stack) > 2:
            cost += stack.pop() * stack[-1]
        return cost
