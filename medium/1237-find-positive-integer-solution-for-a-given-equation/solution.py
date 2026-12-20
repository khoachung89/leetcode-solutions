from typing import List

# This is the CustomFunction's API interface (the test harness passes one in, as LeetCode does):
# class CustomFunction:
#     # Returns f(x, y) for positive integers x and y; f grows strictly in x and in y.
#     def f(self, x: int, y: int) -> int: ...


class Solution:
    def findSolution(self, customfunction: "CustomFunction", z: int) -> List[List[int]]:  # noqa: F821
        # Walk a staircase: x rises from 1 while y falls from 1000.
        res = []
        x, y = 1, 1000
        while x <= 1000 and y >= 1:
            v = customfunction.f(x, y)
            if v < z:
                x += 1  # too small: only a larger x can help for this y
            elif v > z:
                y -= 1  # too large: only a smaller y can help for this x
            else:
                res.append([x, y])
                x += 1  # each x (and each y) has at most one partner
                y -= 1
        return res
