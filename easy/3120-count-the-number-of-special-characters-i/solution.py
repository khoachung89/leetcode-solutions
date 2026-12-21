class Solution:
    def numberOfSpecialChars(self, word: str) -> int:
        seen = set(word)
        return sum(1 for c in "abcdefghijklmnopqrstuvwxyz" if c in seen and c.upper() in seen)
