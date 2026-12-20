INT_MIN, INT_MAX = -(2**31), 2**31 - 1
HALF_MIN = INT_MIN // 2


class Solution:
    def divide(self, dividend: int, divisor: int) -> int:
        if dividend == INT_MIN and divisor == -1:
            return INT_MAX  # the only result that does not fit in 32 bits
        negative = (dividend < 0) != (divisor < 0)
        # work with negative values: -2^31 has no positive counterpart in 32 bits
        a = dividend if dividend < 0 else -dividend
        b = divisor if divisor < 0 else -divisor
        q = 0  # quotient, kept negative as well
        while a <= b:
            d, m = b, -1  # d = b * |m|
            while d >= HALF_MIN and d + d >= a:
                d += d
                m += m
            a -= d
            q += m
        return q if negative else -q
