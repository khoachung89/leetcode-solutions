class Solution:
    def isValid(self, word: str) -> bool:
        if len(word) < 3:
            return False
        vowel = consonant = False
        for ch in word:
            if ch.isascii() and ch.isalpha():
                if ch.lower() in "aeiou":
                    vowel = True
                else:
                    consonant = True
            elif not ("0" <= ch <= "9"):
                return False
        return vowel and consonant
