class Solution:
    def canMeasureWater(self, x: int, y: int, target: int) -> bool:
        # Every reachable total is a multiple of gcd(x, y) that fits in both jugs.
        if target > x + y:
            return False
        a, b = x, y
        while b:
            a, b = b, a % b
        return target % a == 0
