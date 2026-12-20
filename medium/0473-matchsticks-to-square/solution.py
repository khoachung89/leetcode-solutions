from typing import List


class Solution:
    def makesquare(self, matchsticks: List[int]) -> bool:
        total = sum(matchsticks)
        if len(matchsticks) < 4 or total % 4:
            return False
        side = total // 4
        sticks = sorted(matchsticks, reverse=True)  # long sticks first fail fast
        if sticks[0] > side:
            return False
        sides = [0, 0, 0, 0]

        def place(i: int) -> bool:
            if i == len(sticks):
                return True  # all sums equal `side` because the total is 4 * side
            for s in range(4):
                if sides[s] + sticks[i] > side:
                    continue
                if any(sides[t] == sides[s] for t in range(s)):
                    continue  # same length as an earlier side: same subtree
                sides[s] += sticks[i]
                if place(i + 1):
                    return True
                sides[s] -= sticks[i]
            return False

        return place(0)
