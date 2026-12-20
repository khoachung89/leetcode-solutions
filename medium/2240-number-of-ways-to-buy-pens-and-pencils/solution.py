class Solution:
    def waysToBuyPensPencils(self, total: int, cost1: int, cost2: int) -> int:
        ways = 0
        # Fix the number of pens; the money left decides how many pencil counts fit (0 included).
        for pens in range(total // cost1 + 1):
            ways += (total - pens * cost1) // cost2 + 1
        return ways
