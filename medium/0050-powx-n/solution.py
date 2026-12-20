class Solution:
    def myPow(self, x: float, n: int) -> float:
        if n < 0:  # x^-n = (1/x)^n; Python ints never overflow, so -n is safe
            x, n = 1 / x, -n
        result = 1.0
        while n:
            if n & 1:  # this bit of n is set: include the current power of x
                result *= x
            x *= x  # x, x^2, x^4, x^8, ...
            n >>= 1
        return result
