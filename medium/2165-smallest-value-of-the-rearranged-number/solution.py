class Solution:
    def smallestNumber(self, num: int) -> int:
        if num < 0:
            # Negative: the largest magnitude gives the smallest value.
            digits = sorted(str(-num), reverse=True)
            return -int("".join(digits))
        digits = sorted(str(num))
        # Move the first non-zero digit to the front (if any) to avoid a leading zero.
        for i, d in enumerate(digits):
            if d != "0":
                digits[0], digits[i] = digits[i], digits[0]
                break
        return int("".join(digits))
