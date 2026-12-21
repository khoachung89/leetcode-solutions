from typing import List


class Solution:
    def minLights(self, lights: List[int]) -> int:
        n = len(lights)
        diff = [0] * (n + 1)
        for i, v in enumerate(lights):
            if v > 0:
                diff[max(0, i - v)] += 1
                diff[min(n - 1, i + v) + 1] -= 1
        lit = [False] * n
        run = 0
        for i in range(n):
            run += diff[i]
            lit[i] = run > 0
        bulbs = 0
        i = 0
        while i < n:
            if lit[i]:
                i += 1
            else:
                bulbs += 1   # new bulb at i + 1 lights i, i + 1, i + 2
                i += 3
        return bulbs
