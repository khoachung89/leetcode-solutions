class Solution:
    def convertToTitle(self, columnNumber: int) -> str:
        letters = []
        n = columnNumber
        while n > 0:
            n -= 1  # shift to a 0-based digit so 'Z' maps to 25, not 0
            letters.append(chr(ord("A") + n % 26))
            n //= 26
        return "".join(reversed(letters))
