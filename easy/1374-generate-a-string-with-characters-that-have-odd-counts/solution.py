class Solution:
    def generateTheString(self, n: int) -> str:
        # Odd n: one letter n times. Even n: n - 1 (odd) of one letter and 1 of another.
        if n % 2 == 1:
            return "a" * n
        return "a" * (n - 1) + "b"
