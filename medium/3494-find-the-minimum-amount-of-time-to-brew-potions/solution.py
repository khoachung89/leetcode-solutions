from typing import List


class Solution:
    def minTime(self, skill: List[int], mana: List[int]) -> int:
        n = len(skill)
        prefix = [0] * (n + 1)  # prefix[i] = skill[0] + ... + skill[i-1]
        for i, s in enumerate(skill):
            prefix[i + 1] = prefix[i] + s

        finish = [0] * n  # time each wizard finishes the previous potion
        for m in mana:
            # wizard i starts this potion at start + prefix[i] * m, never before finish[i]
            start = 0
            for i in range(n):
                start = max(start, finish[i] - prefix[i] * m)
            for i in range(n):
                finish[i] = start + prefix[i + 1] * m
        return finish[-1]
