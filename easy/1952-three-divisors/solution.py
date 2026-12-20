class Solution:
    def isThree(self, n: int) -> bool:
        # exactly three divisors <=> n = p * p with p prime
        r = int(n ** 0.5)
        while r * r > n:
            r -= 1
        while (r + 1) * (r + 1) <= n:
            r += 1
        if r * r != n or r < 2:
            return False
        d = 2
        while d * d <= r:
            if r % d == 0:
                return False
            d += 1
        return True
