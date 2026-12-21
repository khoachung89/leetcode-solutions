from math import gcd


class Solution:
    def gcdOfOddEvenSums(self, n: int) -> int:
        sum_odd = n * n  # 1 + 3 + ... + (2n - 1)
        sum_even = n * (n + 1)  # 2 + 4 + ... + 2n
        return gcd(sum_odd, sum_even)  # always equals n
