class Solution:
    def reformatNumber(self, number: str) -> str:
        digits = [ch for ch in number if ch.isdigit()]
        blocks = []
        i, n = 0, len(digits)
        # Take blocks of 3 while more than 4 digits remain.
        while n - i > 4:
            blocks.append("".join(digits[i:i + 3]))
            i += 3
        rest = n - i
        if rest == 4:
            blocks.append("".join(digits[i:i + 2]))
            blocks.append("".join(digits[i + 2:i + 4]))
        elif rest > 0:
            blocks.append("".join(digits[i:]))
        return "-".join(blocks)
