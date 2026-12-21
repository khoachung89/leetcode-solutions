class Solution:
    def minimumCost(self, s: str, t: str, flipCost: int, swapCost: int, crossCost: int) -> int:
        a = b = 0  # a: s has 0 and t has 1; b: s has 1 and t has 0
        for x, y in zip(s, t):
            if x != y:
                if x == "0":
                    a += 1
                else:
                    b += 1
        mixed = min(a, b)  # one swap inside s fixes an a-b pair
        rest = abs(a - b)  # same-type mismatches: cross one, then swap
        return (
            mixed * min(2 * flipCost, swapCost)
            + (rest // 2) * min(2 * flipCost, swapCost + crossCost)
            + (rest % 2) * flipCost
        )
