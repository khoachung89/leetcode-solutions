from typing import List


class Solution:
    def tallestBillboard(self, rods: List[int]) -> int:
        # dp[d] = the greatest height of the SHORTER support among all ways to
        # build two supports whose heights differ by d (-1 = not reachable).
        total = sum(rods)
        dp = [-1] * (total + 1)
        dp[0] = 0
        for r in rods:
            cur = dp[:]  # each rod is used at most once: read old, write new
            for d in range(total + 1):
                if dp[d] < 0:
                    continue
                short = dp[d]
                # 1) Put r on the taller support: difference grows, shorter side unchanged.
                if d + r <= total:
                    cur[d + r] = max(cur[d + r], short)
                # 2) Put r on the shorter support.
                if r <= d:
                    # It stays shorter (or ties): difference shrinks by r.
                    cur[d - r] = max(cur[d - r], short + r)
                else:
                    # It overtakes: the old taller side (short + d) becomes the shorter one.
                    cur[r - d] = max(cur[r - d], short + d)
            dp = cur
        return dp[0]
