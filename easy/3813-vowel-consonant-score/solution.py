class Solution:
    def vowelConsonantScore(self, s: str) -> int:
        vowels = consonants = 0
        for ch in s:
            if "a" <= ch <= "z":
                if ch in "aeiou":
                    vowels += 1
                else:
                    consonants += 1
        return vowels // consonants if consonants else 0
