from typing import List


class Solution:
    def findMinMoves(self, machines: List[int]) -> int:
        n = len(machines)
        total = sum(machines)
        if total % n:
            return -1
        avg = total // n
        ans = 0
        flow = 0  # dresses that must cross the boundary to the right of machine i
        for m in machines:
            diff = m - avg
            flow += diff
            # A boundary passes one dress per move; a machine gives at most one per move.
            ans = max(ans, abs(flow), diff)
        return ans
