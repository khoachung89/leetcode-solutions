class Solution:
    def sumOfNumbers(self, l: int, r: int, k: int) -> int:
        mod = 10**9 + 7
        m = r - l + 1                 # digits available per position
        digit_sum = (l + r) * m // 2  # sum of the allowed digits
        # Every position holds each digit m^(k-1) times, and position weights
        # add up to the repunit 11...1 (k ones) = (10^k - 1) / 9.
        repunit = (pow(10, k, mod) - 1) * pow(9, mod - 2, mod) % mod
        return digit_sum * pow(m, k - 1, mod) % mod * repunit % mod
