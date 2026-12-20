class Solution:
    def titleToNumber(self, columnTitle: str) -> int:
        result = 0
        for ch in columnTitle:
            # Horner's rule in base 26 with digits 1..26.
            result = result * 26 + (ord(ch) - ord("A") + 1)
        return result
