class Solution:
    def halvesAreAlike(self, s: str) -> bool:
        vowels = set("aeiouAEIOU")
        half = len(s) // 2
        balance = 0
        for i, ch in enumerate(s):
            if ch in vowels:
                balance += 1 if i < half else -1
        return balance == 0
