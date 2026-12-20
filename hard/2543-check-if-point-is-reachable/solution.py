from math import gcd


class Solution:
    def isReachable(self, targetX: int, targetY: int) -> bool:
        g = gcd(targetX, targetY)
        # reachable exactly when the gcd is a power of two
        return g & (g - 1) == 0
