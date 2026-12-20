class Solution:
    def alternateDigitSum(self, n: int) -> int:
        total = 0
        sign = 1
        # read digits from the right; the leftmost one must end up positive
        while n:
            total += sign * (n % 10)
            sign = -sign
            n //= 10
        # after the loop, sign is the opposite of the leftmost digit's sign
        return -total if sign == 1 else total
