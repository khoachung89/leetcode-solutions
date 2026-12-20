class Solution:
    def countDigitOne(self, n: int) -> int:
        # Count, for each decimal position, how many numbers in 0..n have a 1 there.
        total = 0
        m = 1  # place value of the current position: 1, 10, 100, ...
        while m <= n:
            high = n // (m * 10)  # digits to the left of the position
            cur = (n // m) % 10  # digit at the position
            low = n % m  # digits to the right of the position
            total += high * m
            if cur > 1:
                total += m
            elif cur == 1:
                total += low + 1
            m *= 10
        return total
