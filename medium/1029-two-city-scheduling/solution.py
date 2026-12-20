from typing import List


class Solution:
    def twoCitySchedCost(self, costs: List[List[int]]) -> int:
        # Sort by how much cheaper city A is than city B (a - b ascending).
        order = sorted(costs, key=lambda c: c[0] - c[1])
        n = len(costs) // 2
        # The first half goes to A, the second half to B.
        return sum(c[0] for c in order[:n]) + sum(c[1] for c in order[n:])
