from typing import List


class Solution:
    def minSideJumps(self, obstacles: List[int]) -> int:
        INF = float("inf")
        dp = [1, 0, 1]  # jumps needed to stand in lane 1, 2, 3 at point 0
        for o in obstacles[1:]:
            if o:
                dp[o - 1] = INF  # cannot stand on a rock
            best = min(dp)
            for lane in range(3):
                if lane != o - 1:
                    # Either keep going straight, or jump sideways here from the cheapest lane.
                    dp[lane] = min(dp[lane], best + 1)
        return min(dp)
