class Solution:
    def maximumSwap(self, num: int) -> int:
        digits = list(str(num))
        last = {int(d): i for i, d in enumerate(digits)}  # last position of each digit
        for i, d in enumerate(digits):
            # Find the largest digit bigger than d that appears later; take its last copy.
            for big in range(9, int(d), -1):
                j = last.get(big, -1)
                if j > i:
                    digits[i], digits[j] = digits[j], digits[i]
                    return int("".join(digits))
        return num
