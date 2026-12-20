from typing import List


class Solution:
    def goodDaysToRobBank(self, security: List[int], time: int) -> List[int]:
        n = len(security)
        # down[i]: days in a row up to i where guards never increased.
        # up[i]: days in a row from i on where guards never decreased.
        down = [0] * n
        up = [0] * n
        for i in range(1, n):
            if security[i] <= security[i - 1]:
                down[i] = down[i - 1] + 1
        for i in range(n - 2, -1, -1):
            if security[i] <= security[i + 1]:
                up[i] = up[i + 1] + 1
        return [i for i in range(n) if down[i] >= time and up[i] >= time]
