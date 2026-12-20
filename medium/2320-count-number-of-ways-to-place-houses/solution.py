MOD = 1_000_000_007


class Solution:
    def countHousePlacements(self, n: int) -> int:
        # ways for one side: no two houses on neighbouring plots (Fibonacci-like)
        # empty = ways ending with an empty plot, house = ways ending with a house
        empty, house = 1, 1
        for _ in range(n - 1):
            empty, house = (empty + house) % MOD, empty
        one_side = (empty + house) % MOD
        # the two sides of the street are independent
        return one_side * one_side % MOD
