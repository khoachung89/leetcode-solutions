from math import gcd
from typing import List


class Solution:
    def maxScore(self, nums: List[int]) -> int:
        n = len(nums)
        # Prefix and suffix gcd / lcm let us drop any one element in O(1).
        pg, pl = [0] * (n + 1), [1] * (n + 1)
        sg, sl = [0] * (n + 1), [1] * (n + 1)
        for i in range(n):
            pg[i + 1] = gcd(pg[i], nums[i])
            pl[i + 1] = pl[i] // gcd(pl[i], nums[i]) * nums[i]
        for i in range(n - 1, -1, -1):
            sg[i] = gcd(sg[i + 1], nums[i])
            sl[i] = sl[i + 1] // gcd(sl[i + 1], nums[i]) * nums[i]
        best = pg[n] * pl[n]  # remove nothing
        for i in range(n):  # remove nums[i]; an empty array has gcd 0, so score 0
            g = gcd(pg[i], sg[i + 1])
            l = pl[i] // gcd(pl[i], sl[i + 1]) * sl[i + 1]
            best = max(best, g * l)
        return best
