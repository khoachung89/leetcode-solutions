class Solution:
    def trailingZeroes(self, n: int) -> int:
        # Each trailing zero needs a factor 10 = 2 * 5; fives are the scarce factor.
        # Count multiples of 5, then extra fives from 25, 125, ...
        count = 0
        while n > 0:
            n //= 5
            count += n
        return count
