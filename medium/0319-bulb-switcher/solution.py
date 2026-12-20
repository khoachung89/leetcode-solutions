import math


class Solution:
    def bulbSwitch(self, n: int) -> int:
        # Bulb k is toggled once per divisor of k; only perfect squares have an odd count.
        return math.isqrt(n)
