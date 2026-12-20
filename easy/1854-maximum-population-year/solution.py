from typing import List


class Solution:
    def maximumPopulation(self, logs: List[List[int]]) -> int:
        # delta[y - 1950]: +1 when someone is born, -1 in the year they die.
        delta = [0] * 101
        for birth, death in logs:
            delta[birth - 1950] += 1
            delta[death - 1950] -= 1
        best, alive, year = 0, 0, 1950
        for i in range(101):
            alive += delta[i]
            if alive > best:  # strict: keeps the earliest year on ties
                best, year = alive, 1950 + i
        return year
