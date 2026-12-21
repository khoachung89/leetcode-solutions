class Solution:
    def minimumCost(self, cost1: int, cost2: int, costBoth: int, need1: int, need2: int) -> int:
        def cost(k: int) -> int:
            # k combined items, the rest bought separately
            return k * costBoth + max(0, need1 - k) * cost1 + max(0, need2 - k) * cost2

        # the cost is piecewise linear in k, so a minimum sits at an end or a bend
        return min(cost(0), cost(min(need1, need2)), cost(max(need1, need2)))
