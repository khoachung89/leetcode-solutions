from typing import List


class Solution:
    def closestCost(self, baseCosts: List[int], toppingCosts: List[int], target: int) -> int:
        best = baseCosts[0]

        def better(c: int, b: int) -> bool:
            dc, db = abs(c - target), abs(b - target)
            return dc < db or (dc == db and c < b)

        def dfs(i: int, cur: int) -> None:
            nonlocal best
            if better(cur, best):
                best = cur
            # Adding toppings only raises the cost, so once we reach the target we can stop.
            if i == len(toppingCosts) or cur >= target:
                return
            for k in range(3):
                dfs(i + 1, cur + k * toppingCosts[i])

        for b in baseCosts:
            dfs(0, b)
        return best
