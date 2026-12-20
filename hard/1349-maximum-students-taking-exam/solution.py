from typing import List


class Solution:
    def maxStudents(self, seats: List[List[str]]) -> int:
        n = len(seats[0])
        full = 1 << n
        # dp[mask]: most students so far when the current row's seated columns are `mask`.
        dp = {0: 0}
        for row in seats:
            free = 0
            for c, ch in enumerate(row):
                if ch == ".":
                    free |= 1 << c
            new_dp = {}
            for mask in range(full):
                # Only good seats, and nobody directly beside another student in the row.
                if mask & ~free or mask & (mask >> 1):
                    continue
                cnt = bin(mask).count("1")
                best = -1
                for prev, val in dp.items():
                    # No student in front-left or front-right (diagonally ahead).
                    if mask & (prev << 1) or mask & (prev >> 1):
                        continue
                    best = max(best, val)
                if best >= 0:
                    new_dp[mask] = best + cnt
            dp = new_dp
        return max(dp.values())
