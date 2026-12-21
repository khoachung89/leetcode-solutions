class Solution:
    def scoreBalance(self, s: str) -> bool:
        total = sum(ord(c) - 96 for c in s)
        left = 0
        for c in s[:-1]:  # both parts must be non-empty
            left += ord(c) - 96
            if 2 * left == total:
                return True
        return False
