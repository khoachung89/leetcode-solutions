class Solution:
    def mirrorDistance(self, n: int) -> int:
        rev, x = 0, n
        while x:
            rev = rev * 10 + x % 10
            x //= 10
        return abs(n - rev)
